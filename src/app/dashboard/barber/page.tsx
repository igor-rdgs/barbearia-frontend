"use client";

import { useEffect, useState } from "react";
import { formatUtcDate } from "@/utils/formatUTCDate";

type Appointment = {
  id: number;
  customer: { name: string };
  service: { name: string };
  date: string;
  status: string;
};

export default function BarberDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch(`${baseUrl}/appointments`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Falha ao carregar agendamentos");

      setAppointments(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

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
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Meus Agendamentos</h1>

      {appointments.length === 0 ? (
        <p>Nenhum agendamento encontrado.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {appointments.map((a) => (
            <div
              key={a.id}
              className="bg-white rounded-lg shadow p-4 flex flex-col justify-between"
            >
              <div>
                <p className="font-semibold">{a.customer.name}</p>
                <p className="text-sm text-gray-600">
                  {formatUtcDate(a.date)}
                </p>
                <p className="text-sm">{a.service.name}</p>

                <span
                  className={`inline-block mt-2 text-xs font-medium px-2 py-1 rounded ${
                    a.status === "CONFIRMED"
                      ? "bg-green-100 text-green-700"
                      : a.status === "CANCELLED"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {a.status}
                </span>
              </div>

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