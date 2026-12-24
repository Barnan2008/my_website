import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { DEFAULT_PORTFOLIO_DATA } from './src/data/portfolioData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface GitHubRepoDto {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  fork: boolean;
}

interface GitHubCacheEntry {
  expiresAt: number;
  payload: {
    username: string;
    profileUrl: string;
    repos: GitHubRepoDto[];
    fetchedAt: string;
  };
}

let githubReposCache: GitHubCacheEntry | null = null;
const GITHUB_CACHE_TTL_MS = 10 * 60 * 1000;

function extractGitHubUsername(githubUrl: string): string {
  try {
    const parsed = new URL(githubUrl);
    const segments = parsed.pathname.split('/').filter(Boolean);
    return segments[0] || 'Barnan2008';
  } catch {
    return 'Barnan2008';
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/github/repos', async (_req: Request, res: Response) => {
    const username = extractGitHubUsername(DEFAULT_PORTFOLIO_DATA.profile.github);
    const profileUrl = DEFAULT_PORTFOLIO_DATA.profile.github;

    if (githubReposCache && githubReposCache.expiresAt > Date.now()) {
      res.json(githubReposCache.payload);
      return;
    }

    try {
      const ghResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
            'User-Agent': 'barnan-portfolio-app',
          },
          signal: AbortSignal.timeout(7000),
        }
      );

      if (!ghResponse.ok) {
        const status = ghResponse.status;
        if (status === 403 || status === 429) {
          res.status(429).json({
            error: 'GitHub API rate limit reached temporarily. View repositories directly on GitHub.',
          });
          return;
        }
        res.status(502).json({
          error: 'Could not load public repositories from GitHub right now.',
        });
        return;
      }

      const rawRepos = (await ghResponse.json()) as Array<{
        id: number;
        name: string;
        description: string | null;
        html_url: string;
        homepage: string | null;
        language: string | null;
        stargazers_count: number;
        forks_count: number;
        updated_at: string;
        archived: boolean;
        fork: boolean;
      }>;

      const repos: GitHubRepoDto[] = Array.isArray(rawRepos)
        ? rawRepos
            .filter((repo) => !repo.archived)
            .sort((a, b) => {
              if (b.stargazers_count !== a.stargazers_count) {
                return b.stargazers_count - a.stargazers_count;
              }
              return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
            })
            .slice(0, 6)
            .map((repo) => ({
              id: repo.id,
              name: repo.name,
              description: repo.description,
              htmlUrl: repo.html_url,
              homepage: repo.homepage && repo.homepage.trim() ? repo.homepage.trim() : null,
              language: repo.language,
              stargazersCount: repo.stargazers_count,
              forksCount: repo.forks_count,
              updatedAt: repo.updated_at,
              fork: Boolean(repo.fork),
            }))
        : [];

      const payload = {
        username,
        profileUrl,
        repos,
        fetchedAt: new Date().toISOString(),
      };

      githubReposCache = {
        expiresAt: Date.now() + GITHUB_CACHE_TTL_MS,
        payload,
      };

      res.json(payload);
    } catch (err) {
      console.error('[github] Failed to fetch repos:', err);
      res.status(502).json({
        error: 'Unable to reach GitHub right now. Please try again or open the profile directly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
