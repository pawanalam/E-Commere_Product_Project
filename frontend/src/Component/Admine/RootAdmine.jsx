import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import "./RootAdmine.css";

function RootAdmine() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className={`admin-layout${menuOpen ? " admin-menu-open" : ""}`}>
            <header className="admin-topbar">
                <button
                    className="admin-menu-toggle"
                    type="button"
                    aria-label={menuOpen ? "Close admin navigation" : "Open admin navigation"}
                    aria-expanded={menuOpen}
                    aria-controls="admin-sidebar-navigation"
                    onClick={() => setMenuOpen((isOpen) => !isOpen)}
                >
                    <span />
                    <span />
                    <span />
                </button>
                <div className="admin-topbar-brand">Store<span> Admin</span></div>
            </header>
            {menuOpen && (
                <button
                    className="admin-sidebar-backdrop"
                    type="button"
                    aria-label="Close admin navigation"
                    onClick={() => setMenuOpen(false)}
                />
            )}
            <aside id="admin-sidebar-navigation" className="admin-sidebar">
                <p className="admin-sidebar-label">MANAGEMENT</p>
                <nav className="admin-sidebar-navigation" aria-label="Admin navigation">
                    <NavLink to="/dashboard" end onClick={() => setMenuOpen(false)}>
                        <span aria-hidden="true">▦</span>
                        Dashboard
                    </NavLink>
                    <NavLink to="/addproduct" onClick={() => setMenuOpen(false)}>
                        <span aria-hidden="true">＋</span>
                        Add product
                    </NavLink>
                    <NavLink to="/editproduct" onClick={() => setMenuOpen(false)}>
                        <span aria-hidden="true">✎</span>
                        Edit products
                    </NavLink>
                </nav>
            </aside>
            <div className="admin-content">
                <Outlet />
            </div>
        </div>
    );
}

export default RootAdmine;
