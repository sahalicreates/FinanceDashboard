import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-60 h-screen bg-black/80 p-6 fixed">
      <h1 className="text-blue-400 text-xl font-bold mb-8">Finance Pro</h1>

      <nav className="space-y-4">
        <Link to="/">Dashboard</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/insights">Insights</Link>
      </nav>
    </div>
  );
}