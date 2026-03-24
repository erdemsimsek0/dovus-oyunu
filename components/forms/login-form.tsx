"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/validations/auth";
import { z } from "zod";
import { Button } from "@/components/ui/button";

type Input = z.infer<typeof loginSchema>;

export function LoginForm() {
  const form = useForm<Input>({ resolver: zodResolver(loginSchema) });
  return (
    <form className="w-full space-y-3 rounded-xl border bg-white p-6">
      <h1 className="text-xl font-semibold">Giriş Yap</h1>
      <input className="w-full rounded border p-2" placeholder="E-posta" {...form.register("email")} />
      <input className="w-full rounded border p-2" placeholder="Şifre" type="password" {...form.register("password")} />
      <Button type="submit">Giriş</Button>
    </form>
  );
}
