export default function RegisterPage() {
  return (
    <form className="w-full space-y-3 rounded-xl border bg-white p-6">
      <h1 className="text-xl font-semibold">Kayıt Ol</h1>
      <input className="w-full rounded border p-2" placeholder="Ad Soyad" />
      <input className="w-full rounded border p-2" placeholder="E-posta" />
      <input className="w-full rounded border p-2" placeholder="Telefon" />
      <input className="w-full rounded border p-2" placeholder="Şifre" type="password" />
      <button className="rounded bg-brand-500 px-4 py-2 text-white">Hesap Oluştur</button>
    </form>
  );
}
