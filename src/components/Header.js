// components/Header.js
// Componente Header con navegación y estado del usuario y carrito

import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const LS_CART_COUNT = "cartCount";
const LS_USER = "app_current_user";

export default function Header() {
    const [cartCount, setCartCount] = useState(0);
    const [user, setUser] = useState(null);

    // Cargar usuario y contador del carrito
    useEffect(() => {
        // Cargar usuario y carrito al inicio
        const storedUser = localStorage.getItem(LS_USER);
        setUser(storedUser ? JSON.parse(storedUser) : null);
        const rawCount = localStorage.getItem(LS_CART_COUNT);
        setCartCount(Number(rawCount || 0));

        // Escucha cambios en localStorage (otras pestañas)
        const handleStorage = (e) => {
            if (e.key === LS_CART_COUNT)
                setCartCount(Number(e.newValue || 0));
            if (e.key === LS_USER)
                setUser(e.newValue ? JSON.parse(e.newValue) : null);
        };
        window.addEventListener("storage", handleStorage);

        // 🚀 Escucha cambios del carrito dentro de esta misma pestaña
        const handleCartChange = () => {
            const raw = localStorage.getItem(LS_CART_COUNT);
            setCartCount(Number(raw || 0));
        };
        window.addEventListener("cart:countChanged", handleCartChange);

        // 🚀 Escucha cambios de sesión (login/logout)
        const handleUserChange = () => {
            const u = localStorage.getItem(LS_USER);
            setUser(u ? JSON.parse(u) : null);
        };
        window.addEventListener("auth:changed", handleUserChange);

        // Limpiar todos los listeners al desmontar
        return () => {
            window.removeEventListener("storage", handleStorage);
            window.removeEventListener("auth:changed", handleUserChange);
            window.removeEventListener("cart:countChanged", handleCartChange);
        };
    }, []);



    function logout() {
        localStorage.removeItem(LS_USER);
        setUser(null);
        window.location.hash = "#/login";
    }

    return (
        <header>
            <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
                <div className="container">
                    {/* Logo */}
                    <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
                        <img src="assets/img/logo.png" alt="Logo" width="100" />
                    </Link>

                    {/* Botón hamburguesa */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="mainNav">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <NavLink end className="nav-link" to="/">Home</NavLink>
                            </li>

                            <li className="nav-item"><span className="nav-link disabled">Nosotros</span></li>
                            <li className="nav-item"><span className="nav-link disabled">Servicios</span></li>
                            <li className="nav-item"><span className="nav-link disabled">Portafolio</span></li>
                            <li className="nav-item"><span className="nav-link disabled">Contacto</span></li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/tienda">Tienda</NavLink>
                            </li>
                        </ul>

                        {/* Área derecha */}
                        <div className="d-flex align-items-center gap-3 ms-auto">
                            {user ? (
                                <>
                                    <span className="text-body-secondary">
                                        Hola, <strong>{user.name}</strong>
                                    </span>

                                    {/* Enlace a la cuenta del usuario */}
                                    <NavLink className="nav-link" to="/cuenta">Mi cuenta</NavLink>

                                    {/* Solo visible si es admin */}
                                    {user.role === "admin" && (
                                        <NavLink className="nav-link" to="/admin">Admin</NavLink>
                                    )}

                                    <button className="btn btn-outline-secondary btn-sm" onClick={logout}>
                                        Salir
                                    </button>
                                </>
                            ) : (
                                <>
                                    <NavLink className="nav-link" to="/login">Iniciar sesión</NavLink>
                                    <span className="text-body-secondary">|</span>
                                    <NavLink className="nav-link" to="/registro">Registrar usuario</NavLink>
                                </>
                            )}

                            {/* Carrito */}
                            <NavLink className="nav-link position-relative" to="/carro" aria-label="Carro">
                                <i className="bi bi-cart3 fs-5"></i>
                                <span
                                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary"
                                    style={{ fontSize: "0.65rem" }}
                                >
                                    {cartCount}
                                </span>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
