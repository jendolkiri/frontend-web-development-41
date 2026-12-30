import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import HomePage from "./pages/HomePage";
import Hero from "./component/Hero";
import SkillPage from "./pages/SkillPage";
import ResumePage from "./pages/ResumePage";

function App() {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      {/* <Hero /> */}

      {/* Content */}
      <HomePage />

      {/* Skill Page */}
      {/* <SkillPage /> */}

      {/* Resume Page */}
      <ResumePage />

      {/* Footer */}
      {/* <Footer /> */}
    </div>
  );
}
export default App;