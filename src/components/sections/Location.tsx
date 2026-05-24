import { MapPin, Navigation, ExternalLink } from 'lucide-react';

const Location = () => {
  return (
    <section className="py-24 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-primary-600 font-bold uppercase tracking-wider text-sm">Onde Estamos</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-secondary-900 leading-tight">
                Fácil Acesso no Coração de Mauá
              </h3>
              <p className="text-lg text-secondary-600">
                Estamos localizados em uma área privilegiada na Vila Bocaina, com fácil acesso por transporte público e estacionamento próximo.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-secondary-100 space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary-100 p-3 rounded-xl">
                  <MapPin className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-bold text-secondary-900 text-lg">Endereço</h4>
                  <p className="text-secondary-600">R. Gen. Osório, 62 - 8º andar<br />Vila Bocaina, Mauá - SP, 09310-050</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=-23.667091,-46.457294"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary-600 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center hover:bg-primary-700 transition-colors shadow-lg shadow-primary-100"
                >
                  <Navigation className="mr-2 h-5 w-5" />
                  Como Chegar
                </a>
                <a
                  href="https://maps.google.com/?q=-23.667091,-46.457294"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-secondary-900 border-2 border-secondary-200 px-6 py-3 rounded-xl font-bold flex items-center justify-center hover:bg-secondary-50 transition-colors"
                >
                  Ver no Mapa
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-2xl border border-secondary-100 text-center">
                <p className="text-primary-600 font-bold text-xl">8º</p>
                <p className="text-xs text-secondary-500 font-bold uppercase tracking-widest">Andar</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-secondary-100 text-center">
                <p className="text-primary-600 font-bold text-xl">Mauá</p>
                <p className="text-xs text-secondary-500 font-bold uppercase tracking-widest">Localização</p>
              </div>
            </div>
          </div>

          <div className="h-[500px] rounded-[40px] overflow-hidden shadow-2xl relative group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1d3654.542289139632!2d-46.45948268502046!3d-23.667091!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce69620b1b365b%3A0x7b7b1b3b3b3b3b3b!2sR.%20Gen.%20Os%C3%B3rio%2C%2062%20-%20Vila%20Bocaina%2C%20Mau%C3%A1%20-%20SP%2C%2009310-050!5e0!3m2!1spt-BR!2sbr!4v1621876543210!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              title="Localização do Consultório"
              className="grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 rounded-[40px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
