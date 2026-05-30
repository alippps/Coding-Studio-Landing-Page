const projects = [
  "Dashboard Sekolah",
  "Landing Page Produk",
  "Company Profile",
  "Sistem Inventaris",
  "Dashboard Monitoring",
  "Website UMKM",
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold text-blue-600">Portfolio</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Beberapa tipe project yang bisa kami bangun.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-52 items-center justify-center bg-gradient-to-br from-blue-100 via-white to-slate-100">
                <div className="w-4/5 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
                  <div className="mb-4 h-4 w-24 rounded-full bg-blue-100" />
                  <div className="space-y-3">
                    <div className="h-10 rounded-xl bg-slate-100" />
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-16 rounded-xl bg-blue-100" />
                      <div className="h-16 rounded-xl bg-slate-100" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm font-bold text-blue-600">
                  Project 0{index + 1}
                </p>
                <h3 className="mt-2 text-xl font-black text-slate-950">
                  {project}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Tampilan modern, responsive, dan disiapkan sesuai kebutuhan pengguna.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}