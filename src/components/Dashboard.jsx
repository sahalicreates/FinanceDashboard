import { useStore } from "../store/useStore";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const { transactions } = useStore();

  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((a,b)=>a+b.amount,0);

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((a,b)=>a+b.amount,0);

  const balance = totalIncome - totalExpense;

  const highest = transactions.reduce(
    (a,b)=>a.amount>b.amount?a:b,
    {amount:0}
  );

  return (
    <div className="space-y-6">

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-gradient-to-r from-green-400 to-green-600 text-white p-5 rounded-xl shadow-lg">
          <p>Balance</p>
          <h2 className="text-2xl font-bold">₹{balance}</h2>
        </div>

        <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white p-5 rounded-xl shadow-lg">
          <p>Income</p>
          <h2 className="text-2xl font-bold">₹{totalIncome}</h2>
        </div>

        <div className="bg-gradient-to-r from-red-400 to-red-600 text-white p-5 rounded-xl shadow-lg">
          <p>Expense</p>
          <h2 className="text-2xl font-bold">₹{totalExpense}</h2>
        </div>

      </div>

      {/* CHART */}
      <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg">
        <h2 className="text-white mb-4">Balance Trend</h2>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={transactions}>
            <XAxis dataKey="date" stroke="#fff"/>
            <YAxis stroke="#fff"/>
            <Tooltip/>

            <Line
              type="monotone"
              dataKey="amount"
              stroke="#4ade80"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* INSIGHTS */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold mb-2">Insights</h2>
        <p>🔥 Highest Transaction: {highest.category} (₹{highest.amount})</p>
        <p className="mt-2">💡 Tip: Track your spending regularly</p>
      </div>

    </div>
  );
}