import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Certificates from "../components/Certificates";
import Projects from "../components/Projects";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--canvas)" }}>
      <Hero />
      <About />
      <Experience />
      <Certificates />
      <Projects />
    </div>
  );
}
