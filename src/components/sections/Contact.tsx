import { Send, Phone, MessageCircle, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-64 h-64 bg-primary-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary-900 rounded-[50px] overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-800/20 skew-x-12 transform origin-top translate-x-1/2"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 md:p-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-primary-400 font-bold uppercase tracking-wider text-sm">Agende sua Consulta</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                  Pronto para começar sua <span className="text-primary-400">jornada de cuidado?</span>
                </h3>
                <p className="text-primary-100/80 text-lg">
                  Escolha o canal de sua preferência. Nossa equipe está pronta para te atender e tirar todas as suas dúvidas.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-800 p-3 rounded-xl">
                    <Phone className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-primary-300 text-xs font-bold uppercase tracking-widest">Telefone</p>
                    <p className="text-white font-bold text-lg">(11) 94534-1218</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-primary-800 p-3 rounded-xl">
                    <Clock className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-primary-300 text-xs font-bold uppercase tracking-widest">Horário</p>
                    <p className="text-white font-bold text-lg">Segunda a Sexta: 08h às 20h</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="https://wa.me/5511945341218"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-white text-primary-900 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-primary-50 transition-all shadow-xl hover:-translate-y-1"
                >
                  <MessageCircle className="mr-3 h-6 w-6 fill-primary-900" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 md:p-10 rounded-[40px] border border-white/10">
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-white text-sm font-bold ml-1">Nome Completo</label>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white text-sm font-bold ml-1">E-mail ou Telefone</label>
                  <input
                    type="text"
                    placeholder="Como podemos te retornar?"
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white text-sm font-bold ml-1">Assunto</label>
                  <select className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all appearance-none">
                    <option className="bg-primary-900">Psicologia</option>
                    <option className="bg-primary-900">Neuropsicologia</option>
                    <option className="bg-primary-900">Fonoaudiologia</option>
                    <option className="bg-primary-900">Nutrição</option>
                    <option className="bg-primary-900">Outros</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="w-full bg-primary-500 text-white font-bold py-5 rounded-2xl flex items-center justify-center hover:bg-primary-400 transition-all shadow-lg"
                >
                  Enviar Mensagem
                  <Send className="ml-2 h-5 w-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
