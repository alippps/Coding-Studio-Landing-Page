export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-xl font-black text-slate-950">
            Coding Studio Software House
          </p>
          <p className="mt-3 max-w-md leading-7 text-slate-600">
            Jasa pembuatan website, landing page, dashboard admin, dan sistem internal untuk UMKM, sekolah, instansi, dan startup kecil.
          </p>
        </div>

        <div>
          <p className="font-black text-slate-950">Layanan</p>
          <div className="mt-3 space-y-2 text-slate-600">
            <p>Website</p>
            <p>Landing Page</p>
            <p>Dashboard Admin</p>
            <p>Sistem Internal</p>
          </div>
        </div>

        <div>
          <p className="font-black text-slate-950">Kontak</p>
          <div className="mt-3 space-y-2 text-slate-600">
            <p>WhatsApp</p>
            <p>Email</p>
            <p>Instagram</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl px-5 text-sm text-slate-500">
        © 2026 Coding Studio Software House. All rights reserved.
      </div>
    </footer>
  );
}