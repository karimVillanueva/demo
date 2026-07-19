"use client";

import { Bot, MessageCircle, Send, X } from "lucide-react";
import { FormEvent, useState } from "react";

export function FakeChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(["Hola, soy el asistente demo de TechPulse. El chatbot real se conectará aquí."]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = String(form.get("message") ?? "").trim();
    if (!value) return;
    setMessages((current) => [...current, value, "Esta es una respuesta simulada. Próximamente conectaremos el chatbot."]);
    event.currentTarget.reset();
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <section className="mb-3 w-[min(92vw,360px)] overflow-hidden rounded-3xl border border-white/15 bg-slate-950/95 shadow-2xl backdrop-blur-xl">
          <header className="flex items-center justify-between border-b border-white/10 p-4">
            <div className="flex items-center gap-3"><span className="rounded-full bg-cyan-300/15 p-2"><Bot className="h-5 w-5 text-cyan-300" /></span><div><h2 className="font-semibold text-white">Asistente demo</h2><p className="text-xs text-emerald-300">Simulación activa</p></div></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar chat"><X className="h-5 w-5 text-slate-400" /></button>
          </header>
          <div className="max-h-72 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((message, index) => <p key={`${index}-${message}`} className={`max-w-[88%] rounded-2xl px-4 py-3 leading-5 ${index % 2 === 0 ? "bg-white/10 text-slate-200" : "ml-auto bg-cyan-300 text-slate-950"}`}>{message}</p>)}
          </div>
          <form onSubmit={submit} className="flex gap-2 border-t border-white/10 p-3">
            <input name="message" maxLength={300} autoComplete="off" placeholder="Escribe un mensaje..." className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-300" />
            <button type="submit" className="rounded-full bg-cyan-300 p-3 text-slate-950" aria-label="Enviar mensaje"><Send className="h-4 w-4" /></button>
          </form>
        </section>
      )}
      <button type="button" onClick={() => setOpen((value) => !value)} className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-cyan-300 text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:scale-105" aria-label="Abrir chat demo"><MessageCircle className="h-6 w-6" /></button>
    </div>
  );
}
