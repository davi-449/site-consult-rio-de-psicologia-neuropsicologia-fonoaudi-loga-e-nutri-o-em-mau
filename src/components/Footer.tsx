import { Heart, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Heart className="h-8 w-8 text-primary-400" />
              <span className="font-bold text-xl tracking-tight text-white">
                Consultório Mauá
              </span>
            </div>
            <p className="text-secondary-400 leading-relaxed mb-6">
              Cuidado multidisciplinar em Mauá. Psicologia, fonoaudiologia e nutrição em um só lugar, com foco na sua saúde integral.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Serviços</h3>
            <ul className="space-y-4 text-secondary-400">
              <li>Psicologia Clínica</li>
              <li>Neuropsicologia</li>
              <li>Fonoaudiologia</li>
              <li>Nutrição Clínica</li>
              <li>Avaliação Psicológica</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Links Rápidos</h3>
            <ul className="space-y-4 text-secondary-400">
              <li><a href="#home" className="hover:text-primary-400 transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-primary-400 transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-primary-400 transition-colors">Especialidades</a></li>
              <li><a href="#avaliacoes" className="hover:text-primary-400 transition-colors">Avaliações</a></li>
              <li><a href="#contato" className="hover:text-primary-400 transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-secondary-400">
                <MapPin className="h-5 w-5 text-primary-400 shrink-0 mt-0.5" />
                <span>R. Gen. Osório, 62 - 8º andar<br />Vila Bocaina, Mauá - SP</span>
              </li>
              <li className="flex items-center space-x-3 text-secondary-400">
                <Phone className="h-5 w-5 text-primary-400 shrink-0" />
                <span>(11) 94534-1218</span>
              </li>
              <li className="flex items-center space-x-3 text-secondary-400">
                <Mail className="h-5 w-5 text-primary-400 shrink-0" />
                <span>contato@consultoriomaua.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-800 pt-8 flex flex-col md:flex-row justify-between items-center text-secondary-500 text-sm text-center md:text-left">
          <p>© {new Date().getFullYear()} Consultório Mauá. Todos os direitos reservados.</p>
          <p className="mt-4 md:mt-0">Desenvolvido com carinho para sua saúde.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
