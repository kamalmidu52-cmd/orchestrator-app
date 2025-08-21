import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [msg, setMsg] = React.useState("");

  async function createPayment() {
    const res = await fetch(
      import.meta.env.VITE_API + "/payment_intents",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: 5000,
          currency: "SDG",
          description: "Test payment"
        })
      }
    );
    const data = await res.json();
    setMsg(JSON.stringify(data, null, 2));
  }

  return (
    <div>
      <h1>Multi-Bank Orchestrator</h1>
      <button onClick={createPayment}>Create Payment</button>
      <pre>{msg}</pre>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);