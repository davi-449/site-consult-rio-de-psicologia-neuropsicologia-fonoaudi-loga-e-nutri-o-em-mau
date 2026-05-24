import { Brain, Ear, Utensils, HeartPulse, Sparkles, Activity } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Psicologia Clínica',
      description: 'Atendimento individual para adultos, adolescentes e crianças, focado em autoconhecimento e saúde emocional.',
      icon: Brain,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Neuropsicologia',
      description: 'Avaliação detalhada das funções cognitivas, auxiliando no diagnóstico de TDAH, autismo e declínio cognitivo.',
      icon: Activity,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Fonoaudiologia',
      description: 'Tratamento de distúrbios da fala, linguagem, audição e deglutição para todas as idades.',
      icon: Ear,
      color: 'bg-teal-100 text-teal-600',
    },
    {
      title: 'Nutrição Clínica',
      description: 'Acompanhamento nutricional personalizado para reeducação alimentar e tratamento de patologias.',
      icon: Utensils,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Psicopedagogia',
      description: 'Apoio especializado para dificuldades de aprendizagem e desenvolvimento escolar.',
      icon: Sparkles,
      color: 'bg-pink-100 text-pink-600',
    },
    {
      title: 'Terapia de Casal',
      description: 'Auxílio na resolução de conflitos e fortalecimento dos vínculos afetivos do casal.',
      icon: HeartPulse,
      color: 'bg-red-100 text-red-600',
    },
  ];

  return (
    <section id="servicos" className="py-24 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary-600 font-bold uppercase tracking-wider text-sm">Nossas Especialidades</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-secondary-900 leading-tight">
            Soluções Integradas para seu Cuidado
          </h3>
          <p className="text-lg text-secondary-600 leading-relaxed">
            Oferecemos um leque completo de atendimentos para garantir que sua saúde física e mental estejam sempre em equilíbrio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-secondary-100 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="h-7 w-7" />
              </div>
              <h4 className="text-xl font-bold text-secondary-900 mb-4">{service.title}</h4>
              <p className="text-secondary-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a
                href="https://wa.me/5511945341218"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 font-bold flex items-center hover:text-primary-700 transition-colors"
              >
                Saber Mais
                <Brain className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center p-2 bg-white rounded-2xl shadow-md border border-secondary-100">
            <p className="px-6 py-2 text-secondary-600 font-medium">Não encontrou o que procurava?</p>
            <a
              href="https://wa.me/5511945341218"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors w-full sm:w-auto"
            >
              Fale com um especialista
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
