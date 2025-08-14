"use client";
import { useState } from "react";
import Image from "next/image";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Header() {
  const [activeMenu, setActiveMenu] = useState("Home");

  const menus = [
    { label: "Home", dropdown: true },
    { label: "Services", dropdown: true },
    { label: "Projects", dropdown: true },
    { label: "About", dropdown: true },
    { label: "Contact", dropdown: false },
  ];

  return (
    <nav
//     style={{background: 'linear-gradient(180deg, #000A1F 0%, #000C2F 63.16%)'
// }}
className="navbar navbar-dark">
      <div className="container  margin_set">
        <a className="navbar-brand" href="#">
          <Image src="/logo.png" alt="Logo" width={120} height={40} priority />
        </a>

        <div className="d-none d-lg-flex justify-content-center flex-grow-1">
          <ul className="navbar-nav flex-row gap-3">
            {menus.map((menu) => (
              <li key={menu.label} className="nav-item">
                <a
                  style={{
                    color: "#FFF",
                  }}
                  href="#"
                  className={`nav-link ${
                    activeMenu === menu.label ? "active-menu" : ""
                  }`}
                  onClick={() => setActiveMenu(menu.label)}
                >
                  {menu.label}
                  {menu.dropdown && (
                    <i
                      style={{
                        fontSize: "14px",
                      }}
                      className="fas fa-chevron-down ms-1"
                    ></i>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          className="btn btn-outline-light ms-auto"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#mobileMenu"
          aria-controls="mobileMenu"
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>
      <div
        className="offcanvas offcanvas-end text-bg-dark"
        tabIndex={-1}
        id="mobileMenu"
        aria-labelledby="mobileMenuLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="mobileMenuLabel">
            Menu
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav">
            {menus.map((menu) => (
              <li key={menu.label} className="nav-item">
                <a
                  href="#"
                  className={`nav-link ${
                    activeMenu === menu.label ? "active-menu" : ""
                  }`}
                  onClick={() => setActiveMenu(menu.label)}
                >
                  {menu.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
