const faqs = [
  {
    q: "Berapa lama pengerjaan website?",
    a: "Tergantung kebutuhan. Landing page biasanya lebih cepat, sedangkan sistem custom membutuhkan proses analisis dan development lebih detail.",
  },
  {
    q: "Apakah bisa request desain?",
    a: "Bisa. Desain bisa disesuaikan dengan brand, warna, dan target market bisnis kamu.",
  },
  {
    q: "Apakah website responsive?",
    a: "Ya. Website dibuat responsive untuk mobile, tablet, dan desktop.",
  },
  {
    q: "Apakah bisa membuat sistem custom?",
    a: "Bisa. Kami dapat membuat dashboard admin, sistem internal, sistem inventaris, sistem sekolah, dan kebutuhan bisnis lainnya.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-4xl px-5">
        <div className="text-center">
          <p className="font-bold text-blue-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Pertanyaan yang sering ditanyakan.
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-slate-200 bg-white p-6"
            >
              <summary className="cursor-pointer list-none font-black text-slate-950">
                {faq.q}
              </summary>
              <p className="mt-4 leading-7 text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}