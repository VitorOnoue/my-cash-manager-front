import { ChevronRightIcon } from "lucide-react";

function Transactions(props) {
  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {props.transactions.map((t) => (
        <li key={t.id} className="flex gap-2">
          <button className="bg-slate-400 p-2 rounded-md text-white w-full">
            {t.title}
          </button>
          <button className="bg-slate-400 p-2 rounded-md text-white">
            <ChevronRightIcon />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Transactions;
