"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { HttpError } from "@/services/api";
import {
  getStoredToken,
  getStoredUser,
  login,
  roleToProfile,
} from "@/services/auth";

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = getStoredToken();
    const user = getStoredUser();
    if (token && user) {
      router.replace(`/${roleToProfile(user.rol)}`);
    }
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { usuario } = await login(username.trim(), password);
      router.replace(`/${roleToProfile(usuario.rol)}`);
    } catch (err) {
      if (err instanceof HttpError) {
        setError(err.message);
      } else {
        setError("No se pudo conectar con el servidor. Verifica tu conexión.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-allergy/30 bg-allergy/10 px-3.5 py-2.5 text-sm text-allergy"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="username" className="text-sm font-medium text-foreground">
          Usuario
        </label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="ej. dr.perez o admin"
          className="h-11 rounded-lg border border-field-line bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-medium text-foreground">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="h-11 rounded-lg border border-field-line bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="h-11 cursor-pointer rounded-lg bg-primary text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Ingresando..." : "Iniciar sesión"}
      </button>
    </form>
  );
}
