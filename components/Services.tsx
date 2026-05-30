const services = [
  {
    title: "Website Company Profile",
    desc: "Bangun kredibilitas bisnis dengan website profesional dan responsive.",
  },
  {
    title: "Landing Page",
    desc: "Halaman promosi yang fokus untuk meningkatkan leads dan penjualan.",
  },
  {
    title: "Dashboard Admin",
    desc: "Kelola data bisnis dengan tampilan admin yang rapi dan mudah dipakai.",
  },
  {
    title: "Sistem Internal",
    desc: "Sistem custom untuk operasional, laporan, inventaris, atau workflow bisnis.",
  },
  {
    title: "Website Sekolah",
    desc: "Website informasi sekolah, PPDB, pengumuman, dan profil lembaga.",
  },
  {
    title: "Aplikasi Custom",
    desc: "Solusi digital sesuai kebutuhan UMKM, startup, instansi, dan komunitas.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold text-blue-600">Layanan Utama</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Solusi digital yang bisa disesuaikan dengan kebutuhanmu.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-xl font-black text-blue-600">
                {index + 1}
              </div>
              <h3 className="text-xl font-black text-slate-950">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}