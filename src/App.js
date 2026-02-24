import './App.css';

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Today from "./pages/Today";
import Tomorrow from "./pages/Tomorrow";
import Month from "./pages/Month";

function App() {

  return (
    <BrowserRouter>
      <nav style={navStyle}>
        <Link to="/">Сегодня</Link>
        <Link to="/tomorrow">Завтра</Link>
        <Link to="/month">Месяц</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Today />} />
        <Route path="/tomorrow" element={<Tomorrow />} />
        <Route path="/month" element={<Month />} />
      </Routes>
    </BrowserRouter>
  );

}

const navStyle = {
  display: "flex",
  gap: "20px",
  padding: "20px",
};

export default App;
