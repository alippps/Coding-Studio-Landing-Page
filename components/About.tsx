export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-100 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Website • Dashboard • Sistem Internal
          </span>

          <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
            Solusi Website & Sistem Digital untuk Bisnis yang Ingin Tumbuh
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Coding Studio Software House membantu UMKM, sekolah, instansi, dan startup kecil membangun website, landing page, dashboard admin, serta sistem internal yang modern dan scalable.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              className="rounded-2xl bg-blue-600 px-7 py-4 text-center font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Konsultasi Gratis via WhatsApp
            </a>
            <a
              href="#portfolio"
              className="rounded-2xl border border-slate-200 px-7 py-4 text-center font-bold text-slate-700 transition hover:bg-slate-50"
            >
              Lihat Portfolio
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              ["50+", "Project"],
              ["20+", "Client"],
              ["99%", "Satisfaction"],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="text-3xl font-black text-slate-950">{num}</p>
                <p className="text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-950/10">
          <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
            <div className="mb-5 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-sm text-slate-300">Dashboard Overview</p>
                <p className="mt-2 text-3xl font-black">Rp 128.4M</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-blue-600 p-5">
                  <p className="text-sm text-blue-100">Orders</p>
                  <p className="mt-2 text-2xl font-black">1,204</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-300">Users</p>
                  <p className="mt-2 text-2xl font-black">8,430</p>
                </div>
              </div>

              <div className="h-28 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}