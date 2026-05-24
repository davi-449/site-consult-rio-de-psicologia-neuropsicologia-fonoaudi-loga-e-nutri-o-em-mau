import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-primary-50/50 rounded-l-[100px] hidden lg:block"></div>
      <div className="absolute top-1/4 -left-10 -z-10 w-64 h-64 bg-accent-100/30 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold">
              <CheckCircle className="h-4 w-4" />
              <span>Atendimento Humanizado em Mauá</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 leading-tight">
              Cuidado Completo para sua <span className="text-primary-600">Saúde Mental</span> e Bem-estar
            </h1>
            
            <p className="text-lg text-secondary-600 max-w-xl leading-relaxed">
              Equipe multidisciplinar especializada em Psicologia, Neuropsicologia, Fonoaudiologia e Nutrição. Transformando vidas através de um acolhimento ético e profissional.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="https://wa.me/5511945341218"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-200"
              >
                Agendar Agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="#servicos"
                className="bg-white text-secondary-900 border-2 border-secondary-200 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center hover:bg-secondary-50 transition-all"
              >
                Ver Serviços
              </a>
            </div>
            
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?auto=format&fit=crop&q=80&w=100&h=100`}
                    alt="Paciente"
                  />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-secondary-900">5.0 Estrelas no Google</p>
                <p className="text-secondary-500">+125 avaliações positivas</p>
              </div>
            </div>
          </div>
          
          <div className="relative animate-float">
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800&h=1000"
                alt="Profissional de saúde atendendo"
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Floating cards */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block border border-secondary-100">
              <div className="flex items-center space-x-4">
                <div className="bg-primary-100 p-3 rounded-xl">
                  <Heart className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-secondary-500 uppercase font-bold tracking-wider">Especialidade</p>
                  <p className="font-bold text-secondary-900">Saúde Mental Integrada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Simple Heart icon for the floating card since I can't import it twice easily without proper destructuring
import { Heart } from 'lucide-react';

export default Hero;
