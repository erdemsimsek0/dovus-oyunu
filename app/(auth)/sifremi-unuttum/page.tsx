export default function ForgotPasswordPage() {
  return (
    <form className="w-full space-y-3 rounded-xl border bg-white p-6">
      <h1 className="text-xl font-semibold">Şifremi Unuttum</h1>
      <input className="w-full rounded border p-2" placeholder="E-posta" />
      <button className="rounded bg-brand-500 px-4 py-2 text-white">Sıfırlama Bağlantısı Gönder</button>
    </form>
  );
}
