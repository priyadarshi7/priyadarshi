import Nav from "./components/Nav";
import SideIndex from "./components/SideIndex";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import { Skills, Achievements, CodingProfiles, Contact } from "./components/Lists";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import Toast from "./components/Toast";
import { MotionConfig } from "motion/react";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <SideIndex />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
      <Toast />
    </MotionConfig>
  );
}
