import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: 'Mariana Silva',
      role: 'Paciente de Psicologia',
      content: 'Excelente atendimento! A Dra. é extremamente atenciosa e o ambiente é muito acolhedor. Sinto uma evolução enorme no meu tratamento.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100',
    },
    {
      name: 'Ricardo Oliveira',
      role: 'Pai de paciente da Fono',
      content: 'Meu filho adora as sessões. Em poucos meses já notamos uma melhora significativa na fala e na autoconfiança dele. Recomendo muito!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100',
    },
    {
      name: 'Ana Paula Costa',
      role: 'Paciente de Nutrição',
      content: 'O plano nutricional foi feito sob medida para minha rotina. Pela primeira vez consegui manter uma dieta sem sofrimento e com resultados.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100',
    },
  ];

  return (
    <section id="avaliacoes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl space-y-4 text-left">
            <h2 className="text-primary-600 font-bold uppercase tracking-wider text-sm">Depoimentos</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-secondary-900 leading-tight">
              O que dizem nossos pacientes
            </h3>
            <p className="text-lg text-secondary-600">
              A satisfação de quem confia no nosso trabalho é o que nos motiva a evoluir todos os dias.
            </p>
          </div>
          <div className="flex items-center space-x-4 bg-secondary-50 px-6 py-4 rounded-2xl border border-secondary-100">
            <div className="text-right">
              <p className="font-bold text-secondary-900">Excelente</p>
              <p className="text-sm text-secondary-500">125+ avaliações no Google</p>
            </div>
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-5 w-5 fill-current" />)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-secondary-50 p-8 rounded-3xl relative group hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-secondary-100">
              <Quote className="absolute top-8 right-8 h-10 w-10 text-secondary-200 opacity-50 group-hover:text-primary-100 group-hover:opacity-100 transition-all" />
              
              <div className="flex items-center space-x-4 mb-6">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                <div>
                  <h4 className="font-bold text-secondary-900">{review.name}</h4>
                  <p className="text-xs text-primary-600 font-medium">{review.role}</p>
                </div>
              </div>

              <div className="flex text-yellow-400 mb-4">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}
              </div>

              <p className="text-secondary-600 leading-relaxed italic">
                "{review.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
