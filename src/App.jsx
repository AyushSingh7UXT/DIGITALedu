import Navbar from "./components/Navbar/Navbar";
import Courses from "./pages/Courses";
import Home from "./pages/Home";
import Mentors from "./pages/Mentors";
import Placement from "./pages/Placement";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div>
      <Navbar />
      
      <div id="home">
        <Home />
      </div>

      <div id="courses">
        <Courses />
      </div>

      <div id="placements">
        <Placement />
      </div>

      <div id="mentors">
        <Mentors />
      </div>

      <Footer />
    </div>
  );
}

export default App;
