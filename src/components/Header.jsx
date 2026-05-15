import {
  Bell,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Header() {
    return (
        <header className="flex px-6 pt-4 pb-2 justify-between">
            <div className="flex gap-4 font-bold text-lg">
                <Menu />
                <p>Dashboard</p>
            </div>
            <div className="flex">
                <Bell className="cursor-pointer" />
                <img src="teste.png" alt="avatar" />
                <ChevronDown className="cursor-pointer" />
            </div>
        </header>
    );
}