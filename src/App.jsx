import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Page imports
import Home from "./pages/Home";
import About from "./pages/About";
import Blogs from "./pages/Blogs";



export default function App() {
  return (
    <Router>
      <div className="">

        <main className="">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/blogs" element={<Blogs />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}
