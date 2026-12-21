import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Creative from "./pages/Creative";
import Dev from "./pages/Dev";
import Freelance from "./pages/Freelance";
import Journey from "./pages/Journey";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/freelance" element={<Freelance />} />
          <Route path="/creative" element={<Creative />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/dev" element={<Dev />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
