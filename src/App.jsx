import {
  ArrowDown,
  ArrowLeftRight,
  Bell,
  ChevronDown,
  CircleDollarSign,
  Goal,
  LayoutDashboard,
  LogOut,
  Menu,
} from "lucide-react";
import { useState } from "react";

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
      <aside className="w-64 border-r bg-white flex flex-col p-4 border-gray-100">
        <div className="p-3 text-lg font-bold flex gap-2">
          <CircleDollarSign className="text-indigo-500" />
          <span>MyCashManager</span>
        </div>
        <nav className="mt-8">
          <ul className="space-y-2">
            <li
              className="flex bg-white rounded-xl p-3 gap-2 cursor-pointer
            hover:text-indigo-500
            hover:font-bold
            hover:bg-indigo-50
            transition"
            >
              <LayoutDashboard />
              <span>Dashboards</span>
            </li>
            <li
              className="flex bg-white rounded-xl p-3 gap-2 cursor-pointer
            hover:text-indigo-500
            hover:font-bold
            hover:bg-indigo-50
            transition"
            >
              <ArrowLeftRight />
              <span>Transactions</span>
            </li>
            <li
              className="flex bg-white rounded-xl p-3 gap-2 cursor-pointer
            hover:text-indigo-500
            hover:font-bold
            hover:bg-indigo-50
            transition"
            >
              <Goal />
              <span>Goals</span>
            </li>
          </ul>
        </nav>
        <div className="mt-80 bg-slate-50 rounded-md cursor-pointer">
          <div className="flex justify-around p-2 gap-2">
            <img src="teste.png" alt="img"/>
            <div>
              <p className="font-bold text-md">Name</p>
              <span className="font-bold text-sm">Open profile</span>
            </div>
            <ChevronDown />
          </div>
        </div>
        <div className="mt-auto flex font-bold text-red-500 gap-3 p-3 cursor-pointer">
          <LogOut />
          <span>Log out</span>
        </div>
      </aside>
      <main className="space-y-6 grow">
        <header className="flex p-4 justify-between">
          <div className="flex gap-4 font-bold text-lg">
          <Menu />
          <p>Dashboard</p>
          </div>
          <div className="flex">
            <Bell />
            <img src="teste.png" alt="avatar" />
            <ChevronDown />
          </div>
        </header>
        <section className="bg-white rounded-2xl p-6">
          cards
        </section>
        <section className="bg-white rounded-2xl p-6">
          new transaction form + transaction list
        </section>
        <section className="bg-white rounded-2xl p-6">dashes</section>
      </main>
    </div>
  );
}

export default App;
