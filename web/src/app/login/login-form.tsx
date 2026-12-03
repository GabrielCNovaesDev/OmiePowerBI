"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

function safeNextPath(raw: string | null | undefined): string {
  const fallback = "/";
  if (!raw) return fallback;
  try {
    const next = new URL(raw, window.location.origin);
    if (next.origin !== window.location.origin) return fallback;
    return `${next.pathname}${next.search}` || fallback;
  } catch {
    return raw.startsWith("/") ? raw : fallback;
  }
}

// O login é enviado por JavaScript (sem navegar o formulário), e aí o Chrome
// nem sempre percebe que deu certo e não oferece salvar a senha. Depois do
// login aceito, entregamos a credencial ao gerenciador de senhas pela
// Credential Management API (Chrome/Edge); nos outros navegadores não faz nada.
async function salvarNoNavegador(form: HTMLFormElement) {
  try {
    const w = window as unknown as { PasswordCredential?: new (f: HTMLFormElement) => Credential };
    if (!w.PasswordCredential || !navigator.credentials?.store) return;
    await navigator.credentials.store(new w.PasswordCredential(form));
  } catch {
    // salvar a senha é só conveniência; o login já deu certo
  }
}

export function LoginForm() {
  const params = useSearchParams();
  const [error, setError] = useState<string | null>(
    params.get("error") ? "Não foi possível entrar. Verifique e-mail e senha." : null
  );
  const [pending, setPending] = useState(false);
  const callbackUrl = safeNextPath(params.get("callbackUrl") || "/");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });
    setPending(false);
    if (result?.error) {
      setError("E-mail ou senha inválidos, ou usuário inativo.");
      return;
    }
    await salvarNoNavegador(e.currentTarget);
    window.location.assign(safeNextPath(result?.url || callbackUrl));
  }

  return (
    <form
      id="login"
      method="post"
      action="/api/auth/callback/credentials"
      onSubmit={onSubmit}
      autoComplete="on"
      className="mt-8 space-y-4"
    >
      <label className="block text-sm text-white/80">
        E-mail
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          autoComplete="username"
          className="mt-1 w-full rounded border border-white/20 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan"
        />
      </label>
      <label className="block text-sm text-white/80">
        Senha
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-1 w-full rounded border border-white/20 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan"
        />
      </label>
      {error ? <p className="text-sm text-[#ffb4b4]">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded bg-cyan px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
