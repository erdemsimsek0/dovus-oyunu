export default function ResetPasswordPage() {
  return (
    <form className="w-full space-y-3 rounded-xl border bg-white p-6">
      <h1 className="text-xl font-semibold">Yeni Şifre Belirle</h1>
      <input className="w-full rounded border p-2" placeholder="Yeni şifre" type="password" />
      <button className="rounded bg-brand-500 px-4 py-2 text-white">Kaydet</button>
    </form>
  );
}
