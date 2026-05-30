const testimonials = [
  {
    name: "Budi",
    role: "Owner UMKM",
    text: "Website jadi lebih profesional dan enak dipakai untuk promosi produk.",
  },
  {
    name: "Sinta",
    role: "Admin Sekolah",
    text: "Dashboard internal membantu data sekolah jadi lebih rapi dan mudah dicek.",
  },
  {
    name: "Rizky",
    role: "Founder Startup",
    text: "Proses pengerjaan jelas dari awal, hasilnya clean dan responsive.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold text-blue-600">Testimoni</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Dipercaya untuk membangun solusi digital.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <p className="text-lg text-yellow-400">★★★★★</p>
              <p className="mt-5 leading-7 text-slate-600">“{item.text}”</p>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-black text-blue-600">
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-black text-slate-950">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}