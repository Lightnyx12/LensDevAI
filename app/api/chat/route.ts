import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface ChatRequestBody {
  messages: ChatMessage[];
  repoContext?: {
    fullName: string;
    description: string;
    stars: number;
    forks: number;
    languages: Record<string, number>;
    fileCount: number;
    readme: string | null;
    tree: string[]; // top-level paths
  };
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey || apiKey.includes("REEMPLAZA")) {
    return NextResponse.json(
      { error: "OPENROUTER_API_KEY no configurada en .env.local" },
      { status: 500 }
    );
  }

  const body: ChatRequestBody = await req.json();
  const { messages, repoContext } = body;

  // Build system prompt with repo context if available
  let systemPrompt = `Eres DevLens AI, un asistente experto en análisis de código y repositorios de GitHub.
Eres conciso, técnico y útil. Respondes siempre en el mismo idioma que el usuario.
Si el usuario escribe en español, responde en español. Si escribe en inglés, responde en inglés.

Si el usuario solicita un diagrama de arquitectura, responde únicamente con el bloque de código Mermaid dentro de triple backticks y sin texto adicional. No incluyas explicaciones ni ejemplos fuera del diagrama.`;

  if (repoContext) {
    const topLangs = Object.entries(repoContext.languages)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang]) => lang)
      .join(", ");

    const treeSnippet = repoContext.tree.slice(0, 60).join("\n");

    systemPrompt += `

## Repositorio analizado: ${repoContext.fullName}
- **Descripción**: ${repoContext.description || "Sin descripción"}
- **Estrellas**: ${repoContext.stars} | **Forks**: ${repoContext.forks}
- **Lenguajes principales**: ${topLangs || "desconocido"}
- **Total de archivos**: ${repoContext.fileCount}

### Árbol de archivos (primeros 60 paths):
\`\`\`
${treeSnippet}
\`\`\`

${repoContext.readme ? `### README (extracto):
${repoContext.readme.slice(0, 2000)}${repoContext.readme.length > 2000 ? "\n...(truncado)" : ""}` : "*(Sin README)*"}

Usa este contexto para responder preguntas sobre el repositorio con precisión.`;
  }

  const openRouterMessages = [
    { role: "system" as const, content: systemPrompt },
    ...messages,
  ];

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://lensdevai.vercel.app",
        "X-Title": "LensDevAI",
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-v4-flash",
        messages: openRouterMessages,
        stream: true,
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: err?.error?.message ?? `OpenRouter error ${response.status}` },
        { status: response.status }
      );
    }

    // Stream the response directly to the client
    return new NextResponse(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (err) {
    console.error("[/api/chat]", err);
    return NextResponse.json(
      { error: "No se pudo conectar con OpenRouter" },
      { status: 500 }
    );
  }
}
