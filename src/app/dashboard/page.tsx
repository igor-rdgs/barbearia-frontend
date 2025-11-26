"use client";

import { useEffect, useState } from "react";

export default function DashboardHome() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch(`${baseUrl}/appointments`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .finally(() => setLoading(false));
  }, [baseUrl]);

  const handleAction = async (id: number, action: "confirm" | "cancel") => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch(`${baseUrl}/appointments/${id}/${action}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erro ao atualizar agendamento");

      // Atualiza sem refetch
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: data.status } : a))
      );
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Agendamentos</h1>

      {appointments.length === 0 ? (
        <p>Nenhum agendamento encontrado.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {appointments.map((a) => (
            <div key={a.id} className="bg-white rounded-lg shadow p-4">
              <p className="font-semibold">{a.customer.name}</p>
              <p className="text-sm text-gray-600">
                {new Date(a.date).toLocaleString("pt-BR")}
              </p>
              <p className="text-sm">{a.service.name}</p>
              <p className="text-sm text-gray-600">{a.barber.name}</p>
              <span
                className={`inline-block mt-2 text-xs font-medium px-2 py-1 rounded ${a.status === "CONFIRMED"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                  }`}
              >
                {a.status}
              </span>
              {a.status === "PENDING" && (
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => handleAction(a.id, "confirm")}
                    className="flex-1 bg-green-600 text-white py-1 rounded-lg hover:bg-green-700 text-sm"
                  >
                    Confirmar
                  </button>
                  <button
                    onClick={() => handleAction(a.id, "cancel")}
                    className="flex-1 bg-red-600 text-white py-1 rounded-lg hover:bg-red-700 text-sm"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>

  );
}
