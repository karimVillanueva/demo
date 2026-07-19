"use client";

import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  async function handleProductClick() {
    if (state === "loading") return;
    setState("loading");
    try {
      await fetch("/api/track-click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, pagePath: window.location.pathname }),
        credentials: "same-origin",
      });
      setState("done");
      window.setTimeout(() => setState("idle"), 1400);
    } catch {
      setState("idle");
    }
  }

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20">
      <button
        type="button"
        onClick={handleProductClick}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        aria-label={`Ver ${product.name}`}
      >
        <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${product.accent}`}>
          <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_15%,white_0,transparent_25%),radial-gradient(circle_at_80%_70%,white_0,transparent_20%)]" />
          <div className="absolute -bottom-12 left-1/2 h-52 w-52 -translate-x-1/2 rounded-[3rem] border border-white/30 bg-black/30 shadow-2xl backdrop-blur-md transition duration-500 group-hover:-translate-y-3 group-hover:rotate-3" />
          <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            {product.badge}
          </span>
          <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-white transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <div className="p-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{product.category}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{product.name}</h3>
          <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">{product.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {product.specs.map((spec) => (
              <span key={spec} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                {spec}
              </span>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-xl font-bold text-white">{product.price}</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950">
              {state === "loading" && <LoaderCircle className="h-4 w-4 animate-spin" />}
              {state === "done" && <Check className="h-4 w-4" />}
              {state === "idle" ? "Explorar" : state === "loading" ? "Registrando" : "Registrado"}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
