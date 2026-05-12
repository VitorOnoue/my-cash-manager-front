import { useState } from "react";
import Transactions from "./components/Transactions";
import AddTransaction from "./components/AddTransaction";
import UserInfo from "./components/UserInfo";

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
    <div className="flex h-screen bg-slate-100 flex-wrap">
      <aside className="w-64 border-r bg-slate-200">
        sidebar
      </aside>
      <main className="space-y-6 grow">
        <section className="bg-white rounded-2xl p-6">
          header + cards
        </section>
        <section className="bg-white rounded-2xl p-6">
          new transaction form + transaction list
        </section>
        <section className="bg-white rounded-2xl p-6">
          dashes
        </section>
      </main>
    </div>
  );
}

export default App;
