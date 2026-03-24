export default function CustomerProfilePage() {
  return (
    <section className="max-w-xl rounded-xl border bg-white p-4">
      <h1 className="text-xl font-semibold">Profil Ayarları</h1>
      <div className="mt-3 grid gap-2">
        <input className="rounded border p-2" defaultValue="Demo Kullanıcı" />
        <input className="rounded border p-2" defaultValue="demo@randevu360.com" />
        <button className="rounded bg-brand-500 px-4 py-2 text-white">Kaydet</button>
      </div>
    </section>
  );
}
