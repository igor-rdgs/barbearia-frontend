export function formatUtcDate(dateStr: string) {
  // Remove o "Z" para evitar conversão automática
  const clean = dateStr.replace("Z", "");

  const [datePart, timePart] = clean.split("T");
  const [year, month, day] = datePart.split("-");
  const [hour, minute] = timePart.split(":");

  return `${day}/${month}/${year} às ${hour}:${minute}`;
}