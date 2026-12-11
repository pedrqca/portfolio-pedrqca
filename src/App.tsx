import { AboutSection } from './components/AboutSection';
import { Contact } from './components/Contact';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <StackSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}