import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";

interface GithubProfile {
  public_repos: number;
  followers: number;
  html_url: string;
  name?: string;
  bio?: string;
  avatar_url?: string;
  login: string;
}

interface GithubRepo {
  fork: boolean;
  languages_url: string;
}

interface StatsResponse {
  profile: GithubProfile;
  topLanguages: string[];
}

const EXCLUDED_LANGUAGES = new Set(["HTML", "CSS", "SCSS", "HCL", "Dockerfile",
              "Shell", "Makefile", "PowerShell", "Batchfile",]);

export async function GET() {
  const username = siteConfig.githubUsername;
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    "User-Agent": "Sadew-Portfolio",
    Accept: "application/vnd.github+json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const profileRes = await fetch(`https://api.github.com/users/${username}`, {
    headers,
    next: { revalidate: 3600 },
  });

  if (!profileRes.ok) {
    const message = await profileRes.text();
    return NextResponse.json(
      { error: `GitHub profile fetch failed: ${profileRes.status} ${message}` },
      { status: 502 }
    );
  }

  const profile: GithubProfile = await profileRes.json();
  const reposRes = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=100&type=owner`,
    {
      headers,
      next: { revalidate: 3600 },
    }
  );

  if (!reposRes.ok) {
    const message = await reposRes.text();
    return NextResponse.json(
      { error: `GitHub repos fetch failed: ${reposRes.status} ${message}` },
      { status: 502 }
    );
  }

  const repos: GithubRepo[] = await reposRes.json();
  const ownedRepos = repos.filter((repo) => !repo.fork);

  const languageMaps = await Promise.all(
    ownedRepos.map(async (repo) => {
      const res = await fetch(repo.languages_url, {
        headers,
        next: { revalidate: 3600 },
      });
      if (!res.ok) return {};
      return (await res.json()) as Record<string, number>;
    })
  );

  const languageBytes: Record<string, number> = {};

  for (const langMap of languageMaps) {
    for (const [lang, bytes] of Object.entries(langMap)) {
      if (!EXCLUDED_LANGUAGES.has(lang)) {
        languageBytes[lang] = (languageBytes[lang] ?? 0) + bytes;
      }
    }
  }

  const sorted = Object.entries(languageBytes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([language]) => language);

  // Java list should always be at the top if it exists in the list
  const topLanguages = sorted.includes("Java")
    ? ["Java", ...sorted.filter((lang) => lang !== "Java")]
    : sorted;

  const response: StatsResponse = {
    profile,
    topLanguages,
  };

  return NextResponse.json(response, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=59",
    },
  });
}
