"use client";

import { useState } from "react";
import type { AnalyzeResponse } from "@/types";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AnalyzeResponse | null>(null);

  async function handleAnalyze() {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const json = await res.json();

      if (!res.ok) {
        setError(json.error ?? "Error desconocido");
        return;
      }

      setData(json);
    } catch (err) {
      setError("No se pudo conectar con el servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: "2rem", maxWidth: 700, margin: "0 auto" }}>
      <h1>GitHub Repository Analyzer</h1>

      <input
        type="text"
        placeholder="https://github.com/owner/repo"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "100%", padding: "0.5rem", marginTop: "1rem" }}
      />

      <button
        onClick={handleAnalyze}
        disabled={loading || !url}
        style={{ marginTop: "1rem", padding: "0.5rem 1rem" }}
      >
        {loading ? "Analizando..." : "Analizar"}
      </button>

      {error && <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>}

      {data && (
        <div style={{ marginTop: "1rem" }}>
          <h2>{data.metadata.fullName}</h2>
          <p>{data.metadata.description}</p>
          <p>⭐ {data.metadata.stars}</p>
          <p>Lenguaje principal: {data.metadata.language}</p>
          <p>Archivos en el árbol: {data.tree.length}</p>
          {data.treeTruncated && <p>⚠️ Árbol truncado (repo muy grande)</p>}
          <div style={{ marginTop: "1rem" }}>
            <h3>README</h3>
            {data.readme ? (
              <pre style={{ whiteSpace: "pre-wrap", background: "#f4f4f4", padding: "1rem", maxHeight: 300, overflow: "auto" }}>
                {data.readme}
              </pre>
            ) : (
              <p>No se encontró README para este repositorio.</p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}