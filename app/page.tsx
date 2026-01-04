
/* Importar modulos necesarios*/

import HomologationTableGallery from "@/components/tablahomologolanding"
import Link from "next/link"

export default function Landing() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900">

      {/* Fondo */}
      <div
        className="
          absolute inset-0
          bg-[url('/pagebg.jpg')]
          bg-cover bg-center
        "
      />

      {/* Overlay */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-br
          from-white/20
          via-white/20
          to-white/20
        "
      />

      {/* =====================
          HEADER
      ===================== */}
      <div className="relative z-10">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="text-4xl font-bold tracking-tight">
          Homolo<span className="text-indigo-600">Go</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-lg font-medium text-slate-600">
  {[
    { href: "#como-funciona", label: "Cómo funciona" },
    { href: "#Precios", label: "Precios Suscripciones" },
    { href: "/demo", label: "Demo" },
    { href: "#contacto", label: "Contacto" },
  ].map((item) =>
    item.href.startsWith("/") ? (
      <Link
        key={item.href}
        href={item.href}
        className="
          relative transition-colors
          hover:text-slate-900
          after:absolute after:-bottom-1 after:left-0
          after:h-[2px] after:w-0 after:bg-indigo-600
          after:transition-all after:duration-300
          hover:after:w-full
        "
      >
        {item.label}
      </Link>
    ) : (
      <a
        key={item.href}
        href={item.href}
        className="
          relative transition-colors
          hover:text-slate-900
        "
      >
        {item.label}
      </a>
    )
  )}
</nav>

      </header>

      {/* =====================
          HERO
      ===================== */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-30 items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Homologación inteligente de{" "}
            <span className="text-indigo-600">datos sucios</span>
          </h1>

          <p className="text-lg text-slate-600 mb-8">
            Convierte miles de strings inconsistentes en valores maestros confiables usando
            distancias, heurísticas y reglas explicables. Backend de alto rendimiento en Go.
          </p>

          <div className="flex gap-4">
            <a
              href="/demo"
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg hover:bg-indigo-700 transition"
            >
              Probar demo
            </a>

            <a
              href="#como-funciona"
              className="px-6 py-3 rounded-xl bg-white border border-slate-300 font-semibold hover:bg-slate-100 transition"
            >
              Ver cómo funciona
            </a>
          </div>
        </div>

        {/* =====================
            EJEMPLO
        ===================== */}
          <HomologationTableGallery />


      </section>

      {/* =====================
          VALUE PROPS
      ===================== */}
    
      </div>
    </main>
  )
}
