import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setIncome, addExpense, removeExpense } from "../store/expenseSlice";

export default function ExpenseTracker() {
  const { income, items } = useSelector((state) => state.expense);
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const total = items.reduce((sum, e) => sum + e.amount, 0);
  const remaining = income - total;

  const handleAdd = () => {
    if (!title.trim() || !amount) return;
    dispatch(addExpense(title, amount));
    setTitle("");
    setAmount("");
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20, background: "#22c7f0", color: "white", borderRadius: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <b>Logo</b>
        <label>
          Income{" "}
          <input
            type="number"
            value={income}
            onChange={(e) => dispatch(setIncome(Number(e.target.value)))}
          />
        </label>
      </div>

      <div style={{ margin: "20px 0", display: "flex", gap: 8 }}>
        <input placeholder="Titre" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input type="number" placeholder="Montant" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button onClick={handleAdd}>Add</button>
      </div>

      {items.map((e) => (
        <div key={e.id} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
          <span>{e.title}</span>
          <span>
            {e.amount}{" "}
            {/* <button onClick={() => dispatch(removeExpense(e.id))}>✕</button> */}
          </span>
        </div>
      ))}

      <hr />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <b>Total expenses</b>
        <b>{total}</b>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <b>Remaining money</b>
        <b style={{ color: remaining < 0 ? "#ff4d4d" : "white" }}>{remaining}</b>
      </div>
    </div>
  );
}