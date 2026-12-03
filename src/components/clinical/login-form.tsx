"use client";

import { useState, type FormEvent } from "react";
import { request } from "@/services/api";
import { ActionButton, fieldStyle } from "./ui";

export function LoginForm() {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  async function iniciar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enviando) return;
    setEnviando(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const { data } = await request<{ rol: string }>("/sesion", {
        method: "POST",
        body: JSON.stringify({ username: form.get("username"), contrasena: form.get("password") }),
      }, "/api");
      const perfil = new URLSearchParams(window.location.search).get("perfil");
      const destino = perfil === "administracion" || perfil === "doctor"
        ? perfil
        : data.rol === "ADMIN" ? "administracion" : "doctor";
      window.location.replace(`/${destino}/historia-clinica`);
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo iniciar sesión.");
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={iniciar} className="mt-6 space-y-4">
      <div>
        <label htmlFor="clinimind-usuario" className="mb-1 block text-sm font-bold">Usuario</label>
        <input id="clinimind-usuario" name="username" autoComplete="username" required maxLength={50}
          className={fieldStyle + " h-11"} />
      </div>
      <div>
        <label htmlFor="clinimind-clave" className="mb-1 block text-sm font-bold">Contraseña</label>
        <input id="clinimind-clave" name="password" type="password" autoComplete="current-password"
          required className={fieldStyle + " h-11"} />
      </div>
      {error && <p role="alert" className="text-sm text-allergy">{error}</p>}
      <ActionButton type="submit" disabled={enviando} className="w-full">
        {enviando ? "Entrando…" : "Entrar"}
      </ActionButton>
    </form>
  );
}
