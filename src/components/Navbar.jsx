import { useStore } from "../store/useStore";

export default function Navbar() {
  const { role, setRole, toggleTheme } = useStore();

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">

      <h1 className="text-xl font-bold">Finance Dashboard</h1>

      <div className="flex gap-3 items-center">

        

       <select
  value={role}
  onChange={(e)=>setRole(e.target.value)}
  className="bg-slate-800 text-white px-3 py-2 rounded-lg border border-white/20"
>
  <option value="viewer" className="bg-slate-800 text-white">Viewer</option>
  <option value="admin" className="bg-slate-800 text-white">Admin</option>
</select>

      </div>
    </div>
  );
}