import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>

      {/* NAVBAR */}
      <Navbar />

      {/* NAV LINKS */}
      <div className="flex gap-6 px-6 py-3 bg-white/10 backdrop-blur-md text-white">
        <Link to="/">Dashboard</Link>
        <Link to="/transactions">Transactions</Link>
      </div>

      {/* MAIN CONTENT */}
      <div className="px-6 py-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
        </Routes>
      </div>

    </BrowserRouter>
  );
}