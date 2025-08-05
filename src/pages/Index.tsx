import Preloader from '@/components/Preloader';
import Navigation from '@/components/Navigation';
import FloatingCubes from '@/components/FloatingCubes';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import BackToTop from '@/components/BackToTop';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Preloader />
      <FloatingCubes />
      <Navigation />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>
      
      <BackToTop />
    </div>
  );
};

export default Index;
