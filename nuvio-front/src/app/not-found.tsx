"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center gap-6 px-4 text-center"
      style={{ background: "var(--background)" }}
    >
      
      {/* Número 404 com gradiente */}
      <div className="text-6xl" style={{ color: "var(--muted-foreground)" }}
      >☁️☁️☁️</div>
      <div
        className="select-none font-bold leading-none"
        style={{
          fontSize: "clamp(80px, 20vw, 160px)",
          background: "var(--gradient-primary)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          opacity: 0.18,
          letterSpacing: "-4px",
        }}
      >
        404
      </div>

      {/* Conteúdo centralizado sobre o número */}
      <div className="flex flex-col items-center gap-2" style={{ marginTop: -24 }}>
        <h1
          className="font-semibold"
          style={{ fontSize: 22, color: "var(--foreground)" }}
        >
          Está perdido nas nuvens?
        </h1>
        <p
          style={{
            fontSize: 15,
            color: "var(--muted-foreground)",
            maxWidth: 340,
            lineHeight: 1.6,
          }}
        >
          O endereço que você tentou acessar não existe ou foi removido.
        </p>
      </div>

      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors"
          style={{
            background: "var(--secondary)",
            color: "var(--secondary-foreground)",
            border: "1px solid var(--border)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background =
              "var(--secondary-button-hover-bg)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background =
              "var(--secondary)";
          }}
        >
          Voltar
        </button>
      </div>
      
    </div>
  );
}