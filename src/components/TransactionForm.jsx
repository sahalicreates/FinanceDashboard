import { useState } from "react";
import { useStore } from "../store/useStore";

export default function TransactionForm() {
  const { addTransaction } = useStore();

  const [form, setForm] = useState({
    date:"",
    category:"",
    amount:"",
    type:"expense"
  });

  const handleAdd = () => {
    if (!form.date || !form.category || !form.amount) {
      alert("Fill all fields");
      return;
    }

    addTransaction({
      ...form,
      id: Date.now(), // IMPORTANT FIX
      amount: Number(form.amount)
    });

    // reset
    setForm({ date:"", category:"", amount:"", type:"expense" });
  };

  return (
    <div className="flex flex-wrap gap-2">

      <input
        type="date"
        value={form.date}
        onChange={(e)=>setForm({...form,date:e.target.value})}
        className="bg-white/20 px-2 py-1 rounded"
      />

      <input
        placeholder="Category"
        value={form.category}
        onChange={(e)=>setForm({...form,category:e.target.value})}
        className="bg-white/20 px-2 py-1 rounded"
      />

      <input
        placeholder="Amount"
        value={form.amount}
        onChange={(e)=>setForm({...form,amount:e.target.value})}
        className="bg-white/20 px-2 py-1 rounded"
      />

      <select
  value={form.type}
  onChange={(e)=>setForm({...form,type:e.target.value})}
  className="bg-slate-800 text-white px-2 py-1 rounded border border-white/20"
>
  <option value="expense" className="bg-slate-800 text-white">Expense</option>
  <option value="income" className="bg-slate-800 text-white">Income</option>
</select>

      <button
        onClick={handleAdd}
        className="bg-green-500 px-4 rounded hover:scale-105 transition"
      >
        Add
      </button>
    </div>
  );
}