import { ArrowUp, BanknoteArrowDown, BanknoteArrowUp, PiggyBank, Wallet } from "lucide-react";

export default function SummaryCards() {
    return (
        <section className="flex px-6 gap-4">
            <div className="flex items-center bg-white rounded-sm shadow p-3 gap-3">
                <div className="rounded-full bg-green-100 p-2">
                    <Wallet className="text-green-500" />
                </div>
                <div className="flex flex-col">
                    <span>Total balance</span>
                    <span className="font-bold text-xl">USD 3000.00</span>
                    <div className="flex gap-1">
                        <ArrowUp className="text-green-500" />
                        <span className="text-green-500">12.5%</span>
                        <span>this month</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center bg-white rounded-sm shadow p-3 gap-3">
                <div className="rounded-full bg-green-100 p-2">
                    <BanknoteArrowUp className="text-green-500" />
                </div>
                <div className="flex flex-col">
                    <span>Income</span>
                    <span className="font-bold text-xl">USD 4000.00</span>
                    <div className="flex gap-1">
                        <ArrowUp className="text-green-500" />
                        <span className="text-green-500">12.5%</span>
                        <span>this month</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center bg-white rounded-sm shadow p-3 gap-3">
                <div className="rounded-full bg-red-100 p-2">
                    <BanknoteArrowDown className="text-red-500" />
                </div>

                <div className="flex flex-col">
                    <span>Expenses</span>
                    <span className="font-bold text-xl">USD 2000.00</span>
                    <div className="flex gap-1">
                        <ArrowUp className="text-red-500" />
                        <span className="text-red-500">12.5%</span>
                        <span>this month</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center bg-white rounded-sm shadow p-3 gap-3">
                <div className="rounded-full bg-indigo-100 p-2">
                    <PiggyBank className="text-indigo-500"/>
                </div>
                <div className="flex flex-col">
                    <span>Savings</span>
                    <span className="font-bold text-xl">USD 2000.00</span>
                    <div className="flex gap-1">
                        <ArrowUp className="text-indigo-500" />
                        <span className="text-indigo-500">12.5%</span>
                        <span>this month</span>
                    </div>
                </div>
            </div>
        </section>
    );
}