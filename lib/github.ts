import { Octokit } from "octokit";
import type { RepoMetadata, LanguageStats, TreeResult, TreeItem } from "@/types";

const octokit = new Octokit();

export function parseGitHubUrl(url: string): { owner: string; repo: string } | null {
    try {
        const cleaned = url.trim().replace(/\/$/, "");
        const match = cleaned.match(/github\.com\/([^/]+)\/([^/]+)/);
        if (!match) return null;

        const [, owner, repo] = match;
        return { owner, repo: repo.replace(/\.git$/, "") };
    } catch {
        return null;
    }
}

export async function getRepoMetadata(owner: string, repo: string): Promise<RepoMetadata> {
    const { data } = await octokit.rest.repos.get({ owner, repo });

    return {
        fullName: data.full_name,
        description: data.description,
        owner: data.owner.login,
        stars: data.stargazers_count,
        forks: data.forks_count,
        language: data.language,
        url: data.html_url,
    };
}

export async function getLanguages(owner: string, repo: string): Promise<LanguageStats> {
    const { data } = await octokit.rest.repos.listLanguages({ owner, repo });
    return data;
}

export async function getTree(owner: string, repo: string): Promise<TreeResult> {
    const repoData = await octokit.rest.repos.get({ owner, repo });
    const defaultBranch = repoData.data.default_branch;

    const { data } = await octokit.rest.git.getTree({
        owner,
        repo,
        tree_sha: defaultBranch,
        recursive: "true",
    });

    const tree = data.tree
        .filter((item) => item.path && item.type)
        .map((item) => ({
            path: item.path as string,
            type: item.type as "blob" | "tree",
        }));

    return {
        tree,
        truncated: data.truncated ?? false,
    };
}

export async function getReadme(owner: string, repo: string): Promise<string | null> {
    try {
        const { data } = await octokit.rest.repos.getReadme({
            owner,
            repo,
            headers: {
                accept: "application/vnd.github.raw+json",
            },
        });

        return data as unknown as string;
    } catch (error) {
        return null;
    }
}