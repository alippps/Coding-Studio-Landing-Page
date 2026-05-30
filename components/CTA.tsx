export default function CTA() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-blue-600 px-6 py-14 text-center text-white shadow-2xl shadow-blue-600/20 md:px-16">
        <p className="font-bold text-blue-100">Mulai Sekarang</p>
        <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-black tracking-tight md:text-5xl">
          Siap digitalisasi bisnis dengan website atau sistem yang profesional?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
          Ceritakan kebutuhanmu, kami bantu arahkan solusi yang paling cocok.
        </p>

        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          className="mt-8 inline-flex rounded-2xl bg-white px-8 py-4 font-black text-blue-600 transition hover:bg-blue-50"
        >
          Konsultasi Gratis via WhatsApp
        </a>
      </div>
    </section>
  );
}