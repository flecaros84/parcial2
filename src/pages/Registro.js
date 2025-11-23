// pages/Registro.js
// Página Registro para crear nuevas cuentas de usuario

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Registro() {
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", pass: "", role: "usuario" });
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  function onSubmit(e) {
    e.preventDefault();

    // Leer usuarios actuales
    const raw = localStorage.getItem("app_users");
    const users = raw ? JSON.parse(raw) : [];

    // Verificar si ya existe
    if (users.some(u => u.email === f.email)) {
      setErr("El correo ya está registrado.");
      setOk("");
      return;
    }

    // Crear nuevo usuario
    const nuevo = {
      name: f.name.trim(),
      email: f.email.trim(),
      pass: f.pass,
      role: f.role,
      active: true,
      createdAt: new Date().toISOString(),
    };

    users.push(nuevo);
    localStorage.setItem("app_users", JSON.stringify(users));

    setErr("");
    setOk("Usuario creado. Ya puedes iniciar sesión.");

    // Redirigir al login después de un pequeño delay
    setTimeout(() => nav("/login"), 800);
  }

  return (
    <form className="mx-auto" style={{ maxWidth: 480 }} onSubmit={onSubmit}>
      <h2 className="mb-3">Registro</h2>
      {err && <div className="alert alert-danger">{err}</div>}
      {ok && <div className="alert alert-success">{ok}</div>}

      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input
          className="form-control"
          value={f.name}
          onChange={e => setF({ ...f, name: e.target.value })}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          value={f.email}
          onChange={e => setF({ ...f, email: e.target.value })}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Contraseña</label>
        <input
          type="password"
          className="form-control"
          value={f.pass}
          onChange={e => setF({ ...f, pass: e.target.value })}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Rol</label>
        <select
          className="form-select"
          value={f.role}
          onChange={e => setF({ ...f, role: e.target.value })}
        >
          <option value="usuario">Usuario</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <button className="btn btn-primary">Crear cuenta</button>
    </form>
  );
}
