import { NextResponse } from "next/server";
import {
    parseGitHubUrl,
    getRepoMetadata,
    getLanguages,
    getTree,
    getReadme,
} from "@/lib/github";
import type { AnalyzeResponse } from "@/types";

export async function POST(request: Request) {
    const body = await request.json();
    const { url } = body;

    if (!url || typeof url !== "string") {
        return NextResponse.json(
            { error: "Debes enviar una URL de GitHub válida" },
            { status: 400 }
        );
    }

    const parsed = parseGitHubUrl(url);

    if (!parsed) {
        return NextResponse.json(
            { error: "La URL no tiene el formato de un repositorio de GitHub" },
            { status: 400 }
        );
    }

    const { owner, repo } = parsed;

    try {
        const [metadata, languages, treeResult, readme] = await Promise.all([
            getRepoMetadata(owner, repo),
            getLanguages(owner, repo),
            getTree(owner, repo),
            getReadme(owner, repo),
        ]);

        const response: AnalyzeResponse = {
            metadata,
            languages,
            tree: treeResult.tree,
            treeTruncated: treeResult.truncated,
            readme,
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "No se pudo analizar el repositorio. ¿Existe y es público?" },
            { status: 404 }
        );
    }
}