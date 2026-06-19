import { useEffect } from 'react'

const SERVICIOS = [
  { icon: 'fa-pen-ruler',     title: 'Brand & Design',   desc: 'Identidad visual, brand books y sistemas de diseño que comunican antes de explicar.' },
  { icon: 'fa-bullhorn',      title: 'Advertising',      desc: 'Campañas de publicidad digital orientadas a resultados medibles, no a impresiones vacías.' },
  { icon: 'fa-share-nodes',   title: 'Diffusion',        desc: 'Distribución y contenido estratégico para que tu mensaje llegue donde importa.' },
  { icon: 'fa-filter',        title: 'Funnels & Leads',  desc: 'Embudos de captación y cierre que convierten atención en clientes reales.' },
  { icon: 'fa-chart-line',    title: 'Insights',         desc: 'Datos accionables: medimos, interpretamos y decidimos con evidencia.' },
  { icon: 'fa-handshake',     title: 'Closers',          desc: 'Acompañamiento en el cierre comercial para transformar interés en ingresos.' },
]

const PROCESO = [
  { n: '01', title: 'Briefing',     desc: 'Escuchamos tu negocio y definimos objetivos claros.' },
  { n: '02', title: 'Estrategia',   desc: 'Diseñamos el plan con Minimalismo Persuasivo.' },
  { n: '03', title: 'Producción',   desc: 'Ejecutamos entregables con trazabilidad total.' },
  { n: '04', title: 'Entrega',      desc: 'Mides resultados y escalamos lo que funciona.' },
]

export default function HomePage() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') })
    }, { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="bg-cm-bg">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 md:px-10 pt-20 pb-28">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: 'radial-gradient(120% 90% at 50% -10%, #F3ECFF 0%, #F5F5F7 55%)' }}
        />
        <div className="max-w-[920px] mx-auto text-center">
          <span className="inline-flex items-center gap-2 h-8 px-4 rounded-cm-pill bg-cm-purple-mist text-cm-purple-press text-[12px] font-medium tracking-wide mb-7">
            <i className="fa-solid fa-bolt text-[10px]"></i>
            Comunicación digital estratégica
          </span>
          <h1 className="text-[40px] md:text-[68px] leading-[1.04] font-black tracking-tight text-cm-soft">
            Hacemos que tu marca
            <br className="hidden md:block" /> se mueva con{' '}
            <span className="text-cm-purple">intención</span>.
          </h1>
          <p className="mt-7 text-[17px] md:text-[20px] leading-relaxed text-cm-mute max-w-[620px] mx-auto">
            Un ecosistema de servicios de marca, contenido, publicidad y embudos.
            Minimalismo Persuasivo: lo justo, donde importa, para que vendas más.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-cm-pill bg-cm-purple text-white text-[15px] font-medium shadow-cm-glow hover:bg-cm-purple-hover transition-colors"
            >
              Empezar un proyecto
              <i className="fa-solid fa-arrow-right text-[12px]"></i>
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-cm-pill bg-white text-cm-soft text-[15px] font-medium border border-cm-divider hover:border-cm-purple transition-colors"
            >
              Ver servicios
            </a>
          </div>
        </div>
      </section>

      {/* PROPUESTA */}
      <section className="px-6 md:px-10 -mt-12 pb-24">
        <div className="max-w-[1040px] mx-auto reveal">
          <div className="rounded-cm-xl bg-cm-ink text-white px-8 md:px-14 py-14 md:py-20 shadow-cm-card">
            <div className="grid md:grid-cols-3 gap-10 md:gap-8">
              {[
                { k: 'No somos una agencia', v: 'Somos un ecosistema. Te damos solo lo que mueve la aguja, sin overhead.' },
                { k: 'Estrategia primero', v: 'Cada pieza nace de un objetivo. Si no vende o no posiciona, no la hacemos.' },
                { k: 'Trazabilidad total', v: 'Procesos automatizados, entregas puntuales y datos claros en cada fase.' },
              ].map((c, i) => (
                <div key={i}>
                  <div className="w-11 h-11 rounded-cm-sm bg-cm-purple/20 flex items-center justify-center mb-5">
                    <i className="fa-solid fa-check text-cm-purple-soft"></i>
                  </div>
                  <h3 className="text-[18px] font-bold mb-2">{c.k}</h3>
                  <p className="text-[15px] leading-relaxed text-white/65">{c.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="px-6 md:px-10 pb-24">
        <div className="max-w-[1040px] mx-auto">
          <div className="reveal text-center mb-14">
            <h2 className="text-[30px] md:text-[44px] font-black tracking-tight text-cm-soft">
              Un servicio para cada etapa
            </h2>
            <p className="mt-4 text-[16px] text-cm-mute max-w-[560px] mx-auto">
              Modular. Empieza por lo que necesitas hoy y escala cuando estés listo.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICIOS.map((s, i) => (
              <div
                key={i}
                className="reveal group rounded-cm-lg bg-white border border-cm-divider p-7 hover:border-cm-purple hover:shadow-cm-card transition-all"
              >
                <div className="w-12 h-12 rounded-cm-md bg-cm-purple-haze flex items-center justify-center mb-5 group-hover:bg-cm-purple transition-colors">
                  <i className={`fa-solid ${s.icon} text-[18px] text-cm-purple group-hover:text-white transition-colors`}></i>
                </div>
                <h3 className="text-[18px] font-bold text-cm-soft mb-2">{s.title}</h3>
                <p className="text-[14px] leading-relaxed text-cm-mute">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESO */}
      <section className="px-6 md:px-10 pb-24">
        <div className="max-w-[1040px] mx-auto">
          <div className="reveal mb-12">
            <h2 className="text-[30px] md:text-[44px] font-black tracking-tight text-cm-soft text-center">
              Cómo trabajamos
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESO.map((p, i) => (
              <div key={i} className="reveal rounded-cm-lg bg-white border border-cm-divider p-7">
                <span className="font-mono text-[13px] font-medium text-cm-purple">{p.n}</span>
                <h3 className="text-[18px] font-bold text-cm-soft mt-3 mb-2">{p.title}</h3>
                <p className="text-[14px] leading-relaxed text-cm-mute">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-10 pb-28">
        <div className="max-w-[1040px] mx-auto reveal">
          <div
            className="rounded-cm-xl px-8 md:px-14 py-16 text-center"
            style={{ background: 'linear-gradient(135deg, #8C52FF 0%, #6A33D9 100%)' }}
          >
            <h2 className="text-[28px] md:text-[42px] font-black tracking-tight text-white">
              ¿Listo para mover tu marca?
            </h2>
            <p className="mt-4 text-[16px] text-white/80 max-w-[500px] mx-auto">
              Cuéntanos tu objetivo. Te respondemos con un plan, no con un presupuesto inflado.
            </p>
            <a
              href="https://wa.me/"
              className="mt-9 inline-flex items-center justify-center gap-2 h-12 px-8 rounded-cm-pill bg-white text-cm-purple-press text-[15px] font-semibold hover:bg-cm-purple-haze transition-colors"
            >
              Hablemos ahora
              <i className="fa-solid fa-arrow-right text-[12px]"></i>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-cm-divider bg-white px-6 md:px-10 py-12">
        <div className="max-w-[1040px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <img src="/logo-horizontal.png" alt="Cimoves" className="h-6 w-auto" />
          <p className="text-[13px] text-cm-mute">Comunicación digital estratégica · Minimalismo Persuasivo</p>
          <p className="text-[13px] text-cm-mute">© 2026 Cimoves</p>
        </div>
      </footer>
    </div>
  )
}
