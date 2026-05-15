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

export default function Sidebar() {
    return (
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
                    <img src="teste.png" alt="img" />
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
    );
}