import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";

function App() {
  return (
    <div className="flex h-screen bg-slate-100 flex-wrap">
      <Sidebar />
      <main className="space-y-6 flex-1">
        <Header />
        <SummaryCards />
        <section className="bg-white rounded-2xl p-6">
          new transaction form + transaction list
        </section>
        <section className="bg-white rounded-2xl p-6">dashes</section>
      </main>
    </div>
  );
}

export default App;
