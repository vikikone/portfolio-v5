import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';

const Home = ({ motion }) => (
  <main id="main-content" tabIndex="-1">
    <Hero />
    <About motion={motion} />
    <Projects />
    <Skills />
    <Contact />
  </main>
);

export default Home;
