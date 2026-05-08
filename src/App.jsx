import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavbarC from "./components/NavbarC";
import FooterC from "./components/FooterC";
import "./assets/App.css";
import Home from "./components/Home";
import Details from "./components/Details";
function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column vh-100">
        <header>
          <NavbarC />
        </header>
        <main className="flex-grow-1 bg-p">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Details/:city/:country" element={<Details />} />
          </Routes>
        </main>
        <footer>
          <FooterC />
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
