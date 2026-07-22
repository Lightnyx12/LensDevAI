export interface RepoMetadata {
    fullName: string;
    description: string | null;
    owner: string;
    stars: number;
    forks: number;
    language: string | null;
    url: string;
}

export interface LanguageStats {
    [language: string]: number;
}

export interface TreeItem {
    path: string;
    type: "blob" | "tree";
}

export interface AnalyzeResponse {
    metadata: RepoMetadata;
    languages: LanguageStats;
    tree: TreeItem[];
    treeTruncated: boolean;
    readme: string | null;
}

export interface TreeResult {
    tree: TreeItem[];
    truncated: boolean;
}