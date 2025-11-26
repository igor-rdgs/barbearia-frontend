"use client";

import { useState, useEffect } from "react";

export default function BookingForm() {
  const [barbers, setBarbers] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [serviceId, setServiceId] = useState("");
  const [barberId, setBarberId] = useState("");
  const [date, setDate] = useState("");
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState("");
  const [customer, setCustomer] = useState({ name: "", phone: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  useEffect(() => {
    const fetchData = async () => {
      const [barbersRes, servicesRes] = await Promise.all([
        fetch(`${baseUrl}/public/barbers`),
        fetch(`${baseUrl}/public/services`),
      ]);
      setBarbers(await barbersRes.json());
      setServices(await servicesRes.json());
    };
    fetchData();
  }, [baseUrl]);

  // Busca horários disponíveis
  const fetchAvailability = async () => {
    if (!barberId || !serviceId || !date) return;
    const res = await fetch(
      `${baseUrl}/public/appointments/availability?barberId=${barberId}&serviceId=${serviceId}&date=${date}`
    );
    const data = await res.json();
    setAvailableTimes(data.availableTimes || []);
  };

  // Cria agendamento
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`${baseUrl}/public/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          barberId: Number(barberId),
          serviceId: Number(serviceId),
          date,
          time: selectedTime,
          customerName: customer.name,
          customerPhone: customer.phone,
          customerEmail: customer.email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erro ao criar agendamento");
      }

      setMessage("✅ Agendamento criado com sucesso!");
      setSelectedTime("");
      setCustomer({ name: "", phone: "", email: "" });
    } catch (err: any) {
      setMessage(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto bg-white shadow p-8 rounded-2xl"
    >
      <h3 className="text-xl font-semibold mb-6 text-center">
        Agende seu horário
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Serviço
          </label>
          <select
            className="w-full border rounded-lg p-2"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
          >
            <option value="">Selecione</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {Number(s.price).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Barbeiro
          </label>
          <select
            className="w-full border rounded-lg p-2"
            value={barberId}
            onChange={(e) => setBarberId(e.target.value)}
          >
            <option value="">Selecione</option>
            {barbers.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Data
          </label>
          <input
            type="date"
            className="w-full border rounded-lg p-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={fetchAvailability}
            disabled={!barberId || !serviceId || !date}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            Ver horários
          </button>
        </div>
      </div>

      {availableTimes.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Horário disponível
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {availableTimes.map((time) => (
              <button
                type="button"
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`border rounded-lg py-2 ${
                  selectedTime === time
                    ? "bg-blue-600 text-white"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}

      <h4 className="text-lg font-semibold mb-4">Seus dados</h4>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          placeholder="Nome"
          className="border rounded-lg p-2"
          value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
          required
        />
        <input
          type="tel"
          placeholder="Telefone"
          className="border rounded-lg p-2"
          value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="E-mail"
          className="border rounded-lg p-2 sm:col-span-2"
          value={customer.email}
          onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={loading || !selectedTime}
        className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
      >
        {loading ? "Enviando..." : "Confirmar agendamento"}
      </button>

      {message && (
        <p className="text-center mt-4 text-sm font-medium text-gray-700">
          {message}
        </p>
      )}
    </form>
  );
}
