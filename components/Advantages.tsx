const advantages = [
  "Clean Code Structure",
  "Responsive Mobile First",
  "SEO Friendly",
  "Fast Performance",
  "Modern UI Design",
  "Scalable Architecture",
  "Maintenance Support",
  "Custom Development",
];

export default function Advantages() {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
        <div>
          <p className="font-bold text-blue-400">Keunggulan</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
            Dibangun bukan cuma cantik, tapi juga siap dipakai.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Setiap project dibuat dengan struktur yang rapi, desain modern, dan
            pendekatan development yang mudah dikembangkan ke depannya.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {advantages.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <p className="font-bold">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}