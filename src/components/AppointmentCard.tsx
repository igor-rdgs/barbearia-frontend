import { Appointment } from "@/lib/types";

export default function AppointmentCard({
  appt,
  onAction,
}: {
  appt: Appointment;
  onAction: (id: number, action: "confirm" | "cancel") => void;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col justify-between">
      <div>
        <p className="font-semibold">{appt.customer.name}</p>
        <p className="text-sm text-gray-600">
          {new Date(appt.date).toLocaleString("pt-BR")}
        </p>
        <p className="text-sm">{appt.service.name}</p>

        <span
          className={`inline-block mt-2 text-xs font-medium px-2 py-1 rounded ${
            appt.status === "CONFIRMED"
              ? "bg-green-100 text-green-700"
              : appt.status === "CANCELLED"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {appt.status}
        </span>
      </div>

      {appt.status === "PENDING" && (
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onAction(appt.id, "confirm")}
            className="flex-1 bg-green-600 text-white py-1 rounded-lg hover:bg-green-700 text-sm"
          >
            Confirmar
          </button>
          <button
            onClick={() => onAction(appt.id, "cancel")}
            className="flex-1 bg-red-600 text-white py-1 rounded-lg hover:bg-red-700 text-sm"
          >
            Cancelar
          </button>
        </div>
      )}
    </div>
  );
}