export type Appointment = {
  id: number;
  customer: { name: string };
  service: { name: string };
  date: string;
  status: string;
};