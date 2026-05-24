import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import Testimonials from '../components/sections/Testimonials';
import Location from '../components/sections/Location';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Location />
      <Contact />
    </div>
  );
};

export default Home;
