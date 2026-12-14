import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Research from '@/components/sections/Research';
import Skills from '@/components/sections/Skills';

const Home = ({ motion }) => (
  <main id="main-content" tabIndex="-1">
    <Hero />
    <About motion={motion} />
    <Research />
    <Projects />
    <Skills />
    <Contact />
  </main>
);

export default Home;
