"use client";

import { ShieldCheck, X } from "lucide-react";
import { useState } from "react";

export function CookieBanner({ initialVisible }: { initialVisible: boolean }) {
  const [visible, setVisible] = useState(initialVisible);

  async function choose(choice: "accept" | "reject") {
    await fetch("/api/consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choice }),
      credentials: "same-origin",
    });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-4xl rounded-3xl border border-white/15 bg-slate-950/95 p-5 shadow-2xl backdrop-blur-xl" aria-label="Preferencias de privacidad">
      <button type="button" onClick={() => choose("reject")} className="absolute right-4 top-4 text-slate-400 hover:text-white" aria-label="Cerrar y rechazar cookies opcionales">
        <X className="h-5 w-5" />
      </button>
      <div className="flex flex-col gap-4 pr-8 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-3">
          <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-cyan-300" />
          <div>
            <h2 className="font-semibold text-white">Tu privacidad es primero</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-300">
              Usamos una cookie opcional y seudónima para recordar el navegador y medir qué productos despiertan interés. No activamos este registro sin tu consentimiento. Puedes rechazarlo y seguir navegando.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => choose("reject")} className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">Rechazar</button>
          <button type="button" onClick={() => choose("accept")} className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-200">Aceptar analítica</button>
        </div>
      </div>
    </aside>
  );
}
