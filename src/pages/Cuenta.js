// pages/Cuenta.js
// Página Cuenta que muestra datos del usuario y sus órdenes de compra

import { useState, useEffect } from "react";

const LS_USER = "app_current_user";
const LS_ORDERS = "shop_orders";

export default function Cuenta() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(LS_USER);
    return raw ? JSON.parse(raw) : null;
  });

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const rawOrders = localStorage.getItem(LS_ORDERS);
    const allOrders = rawOrders ? JSON.parse(rawOrders) : [];
    if (user) {
      setOrders(allOrders.filter(o => o.email === user.email));
    }
  }, [user]);

  function logout() {
    localStorage.removeItem(LS_USER);
    setUser(null);
    window.location.hash = "#/login";
  }

  if (!user) {
    return (
      <div className="text-center my-5">
        <h4>No hay sesión activa</h4>
        <a href="#/login" className="btn btn-primary mt-3">Iniciar sesión</a>
      </div>
    );
  }

  return (
    <>
      <h2 className="mb-3">Mi cuenta</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Datos del usuario</h5>
          <p><strong>Nombre:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Rol:</strong> {user.role}</p>
          <button className="btn btn-outline-danger mt-2" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </div>

      <h4 className="mb-3">Mis órdenes de compra</h4>
      {orders.length === 0 ? (
        <p>No tienes compras registradas.</p>
      ) : (
        <div className="list-group">
          {orders.map(o => (
            <div key={o.id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <strong>Orden #{o.id}</strong>
                <small>{new Date(o.date).toLocaleString()}</small>
              </div>
              <ul className="mb-1">
                {o.items.map((it, idx) => (
                  <li key={idx}>
                    {it.nombre} × {it.qty} — ${ (it.precio * it.qty).toLocaleString("es-CL") }
                  </li>
                ))}
              </ul>
              <div className="text-end">
                <strong>Total: ${o.total.toLocaleString("es-CL")}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
