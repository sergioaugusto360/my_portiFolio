import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';
import { Workflow } from './components/Workflow';
import { useReveal } from './hooks/useReveal';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggle } = useTheme();
  useReveal();

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="conteudo">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Workflow />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
