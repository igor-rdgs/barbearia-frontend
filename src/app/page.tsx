import BookingForm from "@/components/BookingForm";

export default async function HomePage() {
  const baseUrl = process.env.API_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/public/services`, {
    next: { revalidate: 60 }, // Revalida a cada 1 min
  });

  if (!res.ok) {
    throw new Error("Falha ao carregar serviços");
  }

  const services = await res.json();

  return (
    <main>
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          {/* <img src="/logo.svg" alt="Logo" className="w-8 h-8" /> */}
          <h1 className="text-lg font-semibold">Barbearia dos Hermanos</h1>
        </div>
        <nav className="flex gap-4 text-sm font-medium">
          <a href="#services" className="hover:text-blue-600 transition">Serviços</a>
          <a href="#about" className="hover:text-blue-600 transition">Sobre</a>
          <a href="#contact" className="hover:text-blue-600 transition">Contato</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-24 bg-gradient-to-b from-blue-50 to-white">
        <h2 className="text-4xl font-bold mb-4">Seu estilo em boas mãos</h2>
        <p className="text-gray-600 mb-8">Agende seu corte de forma rápida e online</p>
        {/* <a
          href="#services"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
        >
          Ver serviços
        </a> */}
      </section>

      {/* Services Section */}
      <section id="services" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-2xl font-semibold text-center mb-10">Serviços</h3>

        {services.length === 0 ? (
          <p className="text-center text-gray-500">Nenhum serviço disponível.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl shadow p-6 flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <h4 className="text-lg font-semibold">{service.name}</h4>
                  <p className="text-gray-500 text-sm mt-1">
                    Duração: {service.duration} min
                  </p>
                </div>
                <div className="mt-6 flex justify-between items-center">
                  <span className="text-blue-600 font-semibold">
                    {Number(service.price).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </span>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Agendar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section id="agendamento" className="max-w-5xl mx-auto px-6 py-20">
        <BookingForm />
      </section> 

      {/* Footer */}
      <footer className="text-center py-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} Barbearia dos Hermanos. Todos os direitos reservados.
      </footer>
    </main>
  );
}
