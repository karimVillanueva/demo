import { cookies } from "next/headers";
import { ArrowRight, LockKeyhole, Radar, Sparkles } from "lucide-react";
import { CookieBanner } from "@/components/CookieBanner";
import { FakeChat } from "@/components/FakeChat";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { CONSENT_COOKIE } from "@/lib/security";

export default async function Home() {
  const cookieStore = await cookies();
  const showConsent = !cookieStore.has(CONSENT_COOKIE);

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(34,211,238,.14),transparent_32%),radial-gradient(circle_at_90%_15%,rgba(139,92,246,.16),transparent_30%)]" />
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <a href="#inicio" className="flex items-center gap-3 font-bold"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-300 text-slate-950"><Radar className="h-5 w-5" /></span><span>TechPulse</span></a>
        <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex"><a href="#productos" className="hover:text-white">Productos</a><a href="#privacidad" className="hover:text-white">Privacidad</a><a href="#demo" className="hover:text-white">Demo</a></div>
        <a href="#productos" className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10">Explorar catálogo</a>
      </nav>

      <section id="inicio" className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-16 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:pt-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200"><Sparkles className="h-4 w-4" /> Tecnología seleccionada para 2026</span>
          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[.95] tracking-[-0.05em] sm:text-7xl">Encuentra la tecnología que mueve tu siguiente gran idea.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">Una experiencia demo con productos de computación, movilidad, audio, hogar inteligente y realidad extendida. Diseñada con privacidad desde el origen.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#productos" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-slate-950">Ver productos <ArrowRight className="h-4 w-4" /></a><a href="#privacidad" className="rounded-full border border-white/15 px-6 py-3 font-semibold hover:bg-white/10">Cómo protegemos tus datos</a></div>
        </div>
        <div className="relative min-h-96 rounded-[3rem] border border-white/10 bg-white/[0.045] p-7 shadow-2xl backdrop-blur-xl">
          <div className="absolute inset-7 rounded-[2.3rem] bg-gradient-to-br from-cyan-400 via-blue-600 to-violet-700 opacity-80" />
          <div className="absolute inset-12 rotate-6 rounded-[2.3rem] border border-white/30 bg-slate-950/45 backdrop-blur-xl" />
          <div className="absolute inset-16 -rotate-3 rounded-[2.3rem] border border-white/20 bg-white/10 p-7 backdrop-blur-xl"><p className="text-sm text-cyan-100">Tendencia de la semana</p><p className="mt-3 text-3xl font-bold">IA privada en dispositivos</p><div className="mt-24 flex items-end justify-between"><div><p className="text-5xl font-black">+42%</p><p className="mt-2 text-sm text-slate-200">interés proyectado</p></div><Radar className="h-16 w-16 text-cyan-200" /></div></div>
        </div>
      </section>

      <section id="productos" className="relative mx-auto max-w-7xl px-6 py-24"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-sm font-bold uppercase tracking-[.22em] text-cyan-300">Catálogo demo</p><h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Tecnología para cada escenario</h2></div><p className="max-w-xl text-slate-400">Al seleccionar un producto, el evento solo se registra cuando existe consentimiento analítico.</p></div><div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>

      <section id="privacidad" className="relative mx-auto max-w-7xl px-6 py-24"><div className="rounded-[3rem] border border-white/10 bg-white/[0.045] p-8 md:p-12"><div className="grid gap-10 lg:grid-cols-3"><div><LockKeyhole className="h-10 w-10 text-cyan-300" /><h2 className="mt-5 text-3xl font-bold">Privacidad por diseño</h2><p className="mt-4 leading-7 text-slate-300">La demo evita datos directamente identificables y mantiene los secretos del backend fuera del navegador.</p></div><div className="space-y-5 text-sm leading-6 text-slate-300"><p><strong className="text-white">Consentimiento previo:</strong> la cookie analítica y los eventos se activan únicamente al aceptar.</p><p><strong className="text-white">Seudonimización:</strong> el navegador recibe un UUID aleatorio; la IP, si se procesa, se conserva únicamente como hash con sal.</p></div><div className="space-y-5 text-sm leading-6 text-slate-300"><p><strong className="text-white">Minimización:</strong> solo se guarda producto, categoría, hora, ruta y metadatos técnicos limitados.</p><p><strong className="text-white">Control:</strong> rechazar elimina la cookie de visitante y no impide usar el sitio.</p></div></div></div></section>

      <section id="demo" className="relative mx-auto max-w-7xl px-6 pb-24"><div className="rounded-[3rem] bg-gradient-to-br from-cyan-300 to-violet-500 p-[1px]"><div className="rounded-[calc(3rem-1px)] bg-slate-950 px-8 py-16 text-center"><p className="text-sm font-bold uppercase tracking-[.22em] text-cyan-300">Preparado para evolucionar</p><h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold">El chat, el catálogo y la analítica están desacoplados para conectar servicios reales después.</h2></div></div></section>

      <footer className="relative border-t border-white/10 px-6 py-10 text-center text-sm text-slate-500">TechPulse es una demostración ficticia. No procesa compras reales.</footer>
      <CookieBanner initialVisible={showConsent} />
      <FakeChat />
    </main>
  );
}
