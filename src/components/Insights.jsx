// import { useStore } from "../store/useStore";

// export default function Insights() {
//   const { transactions = [] } = useStore();

//   const highest =
//     transactions.length > 0
//       ? transactions.reduce((a,b)=>a.amount>b.amount?a:b)
//       : { category: "N/A", amount: 0 };

//   return (
//     <div className="bg-white p-6 shadow rounded">
//       <h2>Insights</h2>
//       <p>Highest: {highest.category} ₹{highest.amount}</p>
//     </div>
//   );
// }