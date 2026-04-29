import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { InteractiveExercises } from "./components/InteractiveExercises";
import { SpeakingPractice } from "./components/SpeakingPractice";
import { Testimonials } from "./components/Testimonials";
import { Results } from "./components/Results";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <div id="about">
          <About />
        </div>
        <div id="services">
          <Services />
        </div>
        <div id="practice">
          <InteractiveExercises />
        </div>
        <SpeakingPractice />
        <div id="reviews">
          <Testimonials />
        </div>
        <Results />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}