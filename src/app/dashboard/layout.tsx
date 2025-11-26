"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-white shadow-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Painel</h2>
        <nav className="space-y-2">

          {user.role === "BARBER" && (
            <a href="/dashboard/barber" className="block text-gray-700 hover:text-blue-600">
              📅 Agendamentos
            </a>
          )}

          {user.role === "ADMIN" && (
            <>
              <a href="/dashboard" className="block text-gray-700 hover:text-blue-600">
                📅 Agendamentos
              </a>
              <a href="/dashboard/barbers" className="block text-gray-700 hover:text-blue-600">
                ✂️ Barbeiros
              </a>
              <a href="/dashboard/services" className="block text-gray-700 hover:text-blue-600">
                💈 Serviços
              </a>
            </>
          )}


        </nav>
        <button
          onClick={handleLogout}
          className="mt-6 text-sm text-red-600 hover:underline"
        >
          Sair
        </button>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
