import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Header */}
      <header className="px-6 py-5 flex justify-between items-center max-w-5xl mx-auto w-full">
        <span className="text-xl font-bold tracking-tight">📄 TalkToMyDoc</span>
        <Link href="/subir" className="text-sm text-slate-400 hover:text-white transition-colors">
          Empezar →
        </Link>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24">
        <div className="inline-block bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-3 py-1 rounded-full mb-8 tracking-wide">
          Powered by Claude AI
        </div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-3xl mb-6 tracking-tight">
          Habla con<br />
          <span className="text-blue-400">tus documentos.</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-xl mb-12 leading-relaxed">
          Sube cualquier PDF — contrato, factura, manual, informe — y hazle
          preguntas en lenguaje normal. La IA te responde con contexto.
        </p>
        <Link
          href="/subir"
          className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-xl text-base font-semibold transition-colors"
        >
          Subir documento gratis
        </Link>
        <p className="text-xs text-slate-600 mt-4">Sin registro. Sin guardar datos. 100% privado.</p>
      </section>

      {/* Demo conversación */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-2xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest text-slate-500 mb-10">
            Ejemplo real
          </p>
          <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
            {/* Header del chat */}
            <div className="border-b border-slate-800 px-5 py-4 flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center text-sm">📄</div>
              <div>
                <p className="text-sm font-medium text-white">contrato_alquiler.pdf</p>
                <p className="text-xs text-slate-500">12 páginas · subido hace un momento</p>
              </div>
            </div>
            {/* Mensajes */}
            <div className="p-5 space-y-4">
              <div className="flex justify-end">
                <div className="bg-blue-500 text-white text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-xs">
                  ¿Cuándo termina el contrato?
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-slate-800 text-slate-200 text-sm px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-sm leading-relaxed">
                  El contrato finaliza el <span className="text-blue-400 font-medium">31 de diciembre de 2026</span>, con prórroga automática de un año si ninguna parte notifica con 30 días de antelación.
                  <p className="text-xs text-slate-500 mt-1">— cláusula 4.2, página 3</p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-blue-500 text-white text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-xs">
                  ¿Quién paga las reparaciones?
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-slate-800 text-slate-200 text-sm px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-sm leading-relaxed">
                  Las reparaciones de <span className="text-blue-400 font-medium">menos de 150€</span> son del inquilino. Las de mayor importe, del propietario.
                  <p className="text-xs text-slate-500 mt-1">— cláusula 7.1, página 6</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-slate-950">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { emoji: '⚡', title: 'Instantáneo', desc: 'Sube el PDF y empieza a preguntar en segundos. Sin configuración.' },
            { emoji: '📍', title: 'Con fuente', desc: 'Cada respuesta indica en qué página y cláusula se basa.' },
            { emoji: '🔒', title: 'Privado', desc: 'Tu documento no se guarda en ningún servidor. Solo en tu sesión.' },
          ].map((f) => (
            <div key={f.title} className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
              <div className="text-3xl mb-4">{f.emoji}</div>
              <h3 className="font-bold text-white text-base mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 px-6 text-center bg-slate-900">
        <h2 className="text-3xl font-bold mb-4">¿Tienes un documento que no entiendes?</h2>
        <p className="text-slate-400 mb-8">Súbelo ahora. Es gratis y no necesitas cuenta.</p>
        <Link
          href="/subir"
          className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-xl text-base font-semibold transition-colors"
        >
          Probar ahora →
        </Link>
      </section>

      <footer className="text-center py-6 text-xs text-slate-600 bg-slate-950">
        Hecho por <a href="https://github.com/domi-stack" className="underline hover:text-slate-400">domi-stack</a> · MIT License
      </footer>
    </main>
  )
}
