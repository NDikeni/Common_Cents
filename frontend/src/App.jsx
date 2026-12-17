import { useState } from "react";
import EnvelopeCard from "./components/EnvelopeCard";
import QuickAddForm from "./components/QuickAddForm";
import TransactionFeed from "./components/TransactionFeed";
import "./App.css";

// Your 12 real database categories (adjust the `max` caps to match your real budget)
const CATEGORIES = [
  { name: "Cleaning", max: 80, color: "#2ec4b6" },
  { name: "Clothes", max: 250, color: "#e76f51" },
  { name: "Dorm room", max: 200, color: "#457b9d" },
  { name: "Fixed", max: 600, color: "#3d5a80" },
  { name: "Fun", max: 180, color: "#9b5de5" },
  { name: "Hair", max: 150, color: "#f15bb5" },
  { name: "Medical", max: 120, color: "#e63946" },
  { name: "Misc", max: 100, color: "#6c757d" },
  { name: "Stationery", max: 60, color: "#f4a261" },
  { name: "Tech", max: 300, color: "#00bbf9" },
  { name: "Toiletries", max: 100, color: "#2a9d8f" },
  { name: "Travel", max: 400, color: "#10b981" },
];

// Starter mock transactions matching your 6 real fields
const INITIAL_TRANSACTIONS = [
  { id: 1, date: "2026-12-16", store: "Target", description: "Laundry detergent & wipes", category: "Cleaning", amount: 24.5, type: "expense" },
  { id: 2, date: "2026-12-15", store: "Uniqlo", description: "Winter sweater", category: "Clothes", amount: 59.9, type: "expense" },
  { id: 3, date: "2026-12-14", store: "CTA / Metra", description: "Weekend train pass", category: "Travel", amount: 35.0, type: "expense" },
  { id: 4, date: "2026-12-12", store: "Northwestern", description: "MSG Leader paycheck", category: "Fixed", amount: 420.0, type: "income" },
  { id: 5, date: "2026-12-11", store: "CVS", description: "Shampoo & skincare", category: "Toiletries", amount: 32.4, type: "expense" },
  { id: 6, date: "2026-12-10", store: "Muji", description: "Gel pens & grid notebook", category: "Stationery", amount: 18.25, type: "expense" },
  { id: 7, date: "2026-12-08", store: "Amazon", description: "USB-C hub", category: "Tech", amount: 45.0, type: "expense" },
];

export default function App() {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);

  // =========================================================================
  // TODO #1 (React / JS): Calculate total spent for a given category
  // Filter `transactions` so you ONLY include items where:
  //   tx.category === categoryName  AND  tx.type === "expense"
  // Then sum up their `amount` values using `.reduce()`.
  // =========================================================================
  const getSpentByCategory = (categoryName) => {
    //Helper function filters through transaction to make category Name and type
    const filtered_transactions = INITIAL_TRANSACTIONS.filter(
      (transaction) => {
      return transaction.category === categoryName && transaction.type === "expense";
    }
  );
    const total_amount = filtered_transactions.reduce(
      (Acc,currentTransaction) =>{
          return Acc + currentTransaction.amount;
        }
    ,
  0);
    return total_amount; // Replace with your .filter().reduce() calculation
  };

  // =========================================================================
  // TODO #2 (React State): Add a new transaction to the top of the list
  // Use `setTransactions` with the spread operator: [newTx, ...transactions]
  // =========================================================================
  const handleAddTransaction = (newTx) => {
    setTransactions([newTx,...transactions])
  };

  return (
    <div className="desktop">
      <main className="retro-window">
        {/* Retro OS Title Bar */}
        <header className="window-titlebar">
          <div className="titlebar-left">
            <span>✉️ Richie — Expense Desk</span>
          </div>
          <div className="window-controls">
            <button aria-label="Minimize">–</button>
            <button aria-label="Maximize">□</button>
            <button aria-label="Close">×</button>
          </div>
        </header>

        {/* Full-Screen Horizontal Split */}
        <div className="dashboard-split">
          {/* LEFT SIDE: 12 Category Envelopes with Arc Gauges */}
          <section className="left-panel">
            <div className="panel-header">
              <h2>Category Envelopes</h2>
              <span className="panel-subtitle">All-Time Spending vs. Max Cap</span>
            </div>

            <div className="envelopes-grid">
              {CATEGORIES.map((cat) => (
                <EnvelopeCard
                  key={cat.name}
                  category={cat.name}
                  max={cat.max}
                  spent={getSpentByCategory(cat.name)}
                  color={cat.color}
                />
              ))}
            </div>
          </section>

          {/* RIGHT SIDE: 80% Transactions (Top) / 20% Quick Add (Bottom) */}
          <section className="right-panel">
            <div className="feed-pane">
              <div className="panel-header">
                <h2>Postmarked Transactions</h2>
                <span className="panel-subtitle">{transactions.length} entries</span>
              </div>
              <TransactionFeed transactions={transactions} />
            </div>

            <div className="quick-add-pane">
              <QuickAddForm
                categories={CATEGORIES.map((c) => c.name)}
                onAddTransaction={handleAddTransaction}
              />
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Retro Taskbar */}
      <footer className="taskbar">
        <div className="taskbar-tabs">
          <span className="taskbar-tab active">✉️ Richie.exe</span>
          <span className="taskbar-tab">📊 12 Envelopes</span>
        </div>
        <span className="taskbar-clock">Common Cents OS</span>
      </footer>
    </div>
  );
}