// pages/Login.js
// Página Login para autenticación de usuarios

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  function onSubmit(e) {
    e.preventDefault();

    // Leer usuarios almacenados
    const raw = localStorage.getItem("app_users");
    const users = raw ? JSON.parse(raw) : [];

    // Buscar coincidencia
    const found = users.find(
      (u) => u.email === email && u.pass === pass && u.active !== false
    );

    if (!found) {
      setErr("Credenciales inválidas o usuario no activo");
      return;
    }

    // Guardar sesión actual
    localStorage.setItem("app_current_user", JSON.stringify(found));

    // 🔔 Nuevo: Notificar al Header que cambió la sesión
    window.dispatchEvent(new Event("auth:changed"));

    // Limpiar errores y redirigir
    setErr("");
    nav("/cuenta");
  }

  return (
    <form className="mx-auto" style={{ maxWidth: 420 }} onSubmit={onSubmit}>
      <h2 className="mb-3">Iniciar sesión</h2>
      {err && <div className="alert alert-danger">{err}</div>}
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Contraseña</label>
        <input
          type="password"
          className="form-control"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          required
        />
      </div>
      <button className="btn btn-primary">Entrar</button>
    </form>
  );
}
