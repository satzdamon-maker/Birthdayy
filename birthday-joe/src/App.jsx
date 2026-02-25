import { Routes, Route, useNavigate } from "react-router-dom";
import Podcast from "./Podcast";
import Birthday from "./Birthday";   // 👈 ADD THIS
import "./index.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1 className="title simple-animate">
        🎂 Happy Birthday Daddyy! 💖
      </h1>

      <p className="subtitle">A day as special as you ✨</p>

      <button
        className="touch-btn"
        onClick={() => navigate("/podcast")}
      >
        click here
      </button>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/podcast" element={<Podcast />} />
      <Route path="/birthday" element={<Birthday />} />  {/* 👈 ADD THIS */}
    </Routes>
  );
}

export default App;