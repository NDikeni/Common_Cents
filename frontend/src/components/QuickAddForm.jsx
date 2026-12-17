import { useState } from "react";

export default function QuickAddForm({ categories, onAddTransaction }) {
  const today = new Date().toISOString().slice(0, 10);

  // Example wired state (already connected to the first two inputs below)
  const [date, setDate] = useState(today);
  const [store, setStore] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState();
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  // =========================================================================
  // TODO #6 (React Forms): Add useState hooks for the remaining 4 fields:
  
  // =========================================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO #6b:
    // 1. Check that `store` and `amount` are filled in (and parseFloat(amount) > 0).
    // 2. Call `onAddTransaction({ id: Date.now(), date, store, description, category, amount: parseFloat(amount), type })`.
    // 3. Reset `store`, `description`, and `amount` back to "".
    console.log("Form submitted!");
    if ((amount === "") || (store === "")){
      return
    }
  };

  return (
    <form className="quick-add-form" onSubmit={handleSubmit}>
      <div className="quick-add-row">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-label="Date"
        />
        <input
          type="text"
          placeholder="Store (e.g. Target)"
          value={store}
          onChange={(e) => setStore(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          /* TODO: bind value={description} and onChange */
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="quick-add-row">
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="Amount ($)"
          /* TODO: bind value={amount} and onChange */
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select /* TODO: bind value={category} and onChange */> 
          {categories.map((cat) => (
            <option key={cat} value={cat} onChange={(e) => setCategory(e.target.value)}>
              {cat}
            </option>
          ))}
        </select>

        {/* Income / Expense Toggle */}
        <select /* TODO: bind value={type} and onChange */>
          <option value="expense" onClick={setType("expense")}>Expense (-)</option>
          <option value="income" onClick={setType("income")}>Income (+)</option>
        </select>

        <button type="submit" className="btn-coral">
          Stamp &amp; Log →
        </button>
      </div>
    </form>
  );
}