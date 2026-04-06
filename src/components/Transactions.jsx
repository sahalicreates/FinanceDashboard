import { useStore } from "../store/useStore";
import { useState } from "react";
import TransactionForm from "./TransactionForm";

export default function Transactions() {
  const { transactions, role, deleteTransaction } = useStore();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("latest");

  let filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "amount") {
    filtered = [...filtered].sort((a,b)=>b.amount-a.amount);
  }

  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg space-y-4 text-white">

      {/* TOP BAR */}
      <div className="flex justify-between items-center">

        <input
          placeholder="Search category..."
          onChange={(e)=>setSearch(e.target.value)}
          className="bg-white/20 px-3 py-2 rounded-lg outline-none"
        />

        <select
  onChange={(e)=>setSort(e.target.value)}
  className="bg-slate-800 text-white px-3 py-2 rounded-lg border border-white/20"
>
  <option value="latest" className="bg-slate-800 text-white">Latest</option>
  <option value="amount" className="bg-slate-800 text-white">Amount</option>
</select>

      </div>

      {/* ADMIN FORM */}
      {role === "admin" && <TransactionForm />}

      {/* TABLE HEADER */}
      <div className="grid grid-cols-4 font-semibold border-b border-white/30 pb-2">
        <span>Date</span>
        <span>Category</span>
        <span>Amount</span>
        <span>Type</span>
      </div>

      {/* DATA */}
      {filtered.length === 0 && <p>No transactions</p>}

      {filtered.map(t => (
        <div key={t.id} className="grid grid-cols-4 p-3 bg-white/10 rounded-lg hover:scale-[1.02] transition">

          <span>{t.date}</span>
          <span>{t.category}</span>

          <span className={t.type==="income" ? "text-green-400" : "text-red-400"}>
            ₹{t.amount}
          </span>

          <div className="flex justify-between">
            <span>{t.type}</span>

            {role==="admin" && (
              <button onClick={()=>deleteTransaction(t.id)}>Delete</button>
            )}
          </div>

        </div>
      ))}

    </div>
  );
}