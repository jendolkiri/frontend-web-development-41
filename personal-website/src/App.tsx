import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import HomePage from "./pages/HomePage";
import Hero from "./component/Hero";
import SkillPage from "./pages/SkillPage";
import ResumePage from "./pages/ResumePage";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* About Page */}
      <AboutPage />

      {/* Content */}
      {/* <HomePage /> */}

      {/* Skill Page */}
      <SkillPage />

      {/* Resume Page */}
      <ResumePage />

      {/* Footer */}
      {/* <Footer /> */}
    </div>
  );
}
export default App;