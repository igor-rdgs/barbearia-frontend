"use client";

import { logout } from "@/lib/auth";

export default function Navbar() {
  return (
    <nav className="bg-white shadow px-4 py-3 flex justify-between">
      <h1 className="font-semibold">Barbearia dos Hermanos</h1>
      <button onClick={logout} className="text-red-600 font-semibold">
        Sair
      </button>
    </nav>
  );
}