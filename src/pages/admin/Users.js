// pages/admin/Users.js
// Página Users para gestionar usuarios de la aplicación

import { useEffect, useState } from "react";

const LS_USERS = "app_users";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", pass: "", role: "usuario", active: true });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(LS_USERS) || "[]");
    setUsers(data);
  }, []);

  function saveUsers(next) {
    setUsers(next);
    localStorage.setItem(LS_USERS, JSON.stringify(next));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.email || !form.pass) {
      alert("El usuario debe tener email y contraseña");
      return;
    }

    let next = [...users];

    if (editing !== null) {
      next[editing] = { ...form };
    } else {
      const existe = next.find((u) => u.email === form.email);
      if (existe) return alert("Ya existe un usuario con ese correo");
      next.push(form);
    }

    saveUsers(next);
    clearForm();
  }

  function handleEdit(index) {
    setEditing(index);
    setForm(users[index]);
  }

  function handleToggleActive(index) {
    const next = [...users];
    next[index].active = !next[index].active;
    saveUsers(next);
  }

  function handleDelete(index) {
    if (window.confirm("¿Eliminar este usuario?")) {
      const next = users.filter((_, i) => i !== index);
      saveUsers(next);
    }
  }

  function clearForm() {
    setEditing(null);
    setForm({ name: "", email: "", pass: "", role: "usuario", active: true });
  }

  return (
    <div>
      <h2 className="mb-4">Gestión de Usuarios</h2>

      {/* Tabla de usuarios */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped align-middle">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">
                      No hay usuarios registrados.
                    </td>
                  </tr>
                ) : (
                  users.map((u, i) => (
                    <tr key={i}>
                      <td>{u.name || "—"}</td>
                      <td>{u.email}</td>
                      <td>
                        <span
                          className={`badge ${
                            u.role === "admin" ? "bg-danger" : "bg-secondary"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td>
                        <button
                          className={`btn btn-sm ${
                            u.active ? "btn-success" : "btn-outline-secondary"
                          }`}
                          onClick={() => handleToggleActive(i)}
                        >
                          {u.active ? "Activo" : "Inactivo"}
                        </button>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => handleEdit(i)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(i)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="card shadow-sm">
        <div className="card-header fw-semibold">
          {editing !== null ? "Editar Usuario" : "Agregar Usuario"}
        </div>
        <div className="card-body">
          <form className="row g-3" onSubmit={handleSubmit}>
            <div className="col-md-3">
              <label className="form-label">Nombre</label>
              <input
                className="form-control"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                value={form.pass}
                onChange={(e) => setForm({ ...form, pass: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Rol</label>
              <select
                className="form-select"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="usuario">Usuario</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="col-md-1 d-flex align-items-end">
              <button className="btn btn-primary w-100">
                <i className="bi bi-save"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
