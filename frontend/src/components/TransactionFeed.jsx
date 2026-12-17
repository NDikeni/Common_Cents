export default function TransactionFeed({ transactions }) {
  // =========================================================================
  // TODO #4 (React): Handle empty state
  // =========================================================================
  if (transactions.length === 0){
    return <p>No transactions yet</p>
  }

  return (
    <div className="table-scroll">
      <table className="ledger-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Store &amp; Description</th>
            <th>Category</th>
            <th className="align-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {/* =================================================================
              TODO #5 (React / JSX): Replace the sample row below by mapping
              over `transactions` (remember `key={tx.id}`!).
             ================================================================= */}
          {
          transactions.map((transaction) => (
          <tr key={transaction.id}>
            <td className="cell-date">{transaction.date}</td>
            <td>
              <div className="cell-store">{transaction.store}</div>
              <div className="cell-desc">{transaction.description}</div>
            </td>
            <td>
              <span className="stamp-badge">{transaction.category}</span>
            </td>
            <td className={`align-right amount-${transaction.type === "expense" ? "expense" : "income" }`}>{transaction.type === "expense" ? "-" : "+" }${transaction.amount}</td>
          </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}