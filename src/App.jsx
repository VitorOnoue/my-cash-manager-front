import { useState } from "react";
import Transactions from "./components/Transactions";
import AddTransaction from "./components/AddTransaction";

function App() {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: "Electricity bill",
      description: "My home electricity bill - per month",
      value_in_cents: 15232,
      type: "Expense",
      category: "Bills",
      date: "05/05/2026",
    },
    {
      id: 2,
      title: "Restaurants/Delivery",
      description: "How much I spend with food - per month",
      value_in_cents: 100000,
      type: "Expense",
      category: "Lifestyle",
      date: "05/05/2026",
    },
    {
      id: 3,
      title: "Work's monthly payment",
      description:
        "How much I receive in a month from bagasa's, the company I work at",
      value_in_cents: 300000,
      type: "Income",
      category: "Salary",
      date: "05/05/2026",
    },
  ]);

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px]">
        <h1 className="text-3xl text-slate-100 font-bold text-center p-2">
          My Cash Manager
        </h1>
        <Transactions transactions={transactions} />
        <AddTransaction />
      </div>
    </div>
  );
}

export default App;
