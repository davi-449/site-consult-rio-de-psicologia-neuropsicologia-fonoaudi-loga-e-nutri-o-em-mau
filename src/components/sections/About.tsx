import { Award, Users, Clock, ShieldCheck } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Anos de Experiência', value: '10+', icon: Clock },
    { label: 'Pacientes Atendidos', value: '2.5k+', icon: Users },
    { label: 'Especialistas', value: '8', icon: Award },
    { label: 'Avaliação Google', value: '5.0', icon: ShieldCheck },
  ];

  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400&h=500"
                alt="Consultório"
                className="rounded-3xl shadow-lg mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=400&h=500"
                alt="Equipe"
                className="rounded-3xl shadow-lg"
              />
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary-50 rounded-full blur-[100px]"></div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-primary-600 font-bold uppercase tracking-wider text-sm">Quem Somos</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-secondary-900 leading-tight">
                Dedicados ao seu Bem-estar com Excelência e Ética
              </h3>
              <p className="text-lg text-secondary-600 leading-relaxed">
                Localizado no coração de Mauá, nosso consultório nasceu do desejo de oferecer um atendimento de saúde mental e bem-estar que une ciência e humanização. 
              </p>
              <p className="text-secondary-600 leading-relaxed">
                Acreditamos que cada indivíduo é único e merece um plano terapêutico personalizado. Nossa equipe multidisciplinar trabalha de forma integrada para garantir que você receba o melhor suporte em todas as etapas da sua jornada de cuidado.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <stat.icon className="h-5 w-5 text-primary-600" />
                    <span className="text-2xl font-bold text-secondary-900">{stat.value}</span>
                  </div>
                  <p className="text-sm text-secondary-500 font-medium uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <a
                href="#contato"
                className="inline-flex items-center font-bold text-primary-600 hover:text-primary-700 group transition-colors"
              >
                Saiba mais sobre nossa história
                <Award className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
