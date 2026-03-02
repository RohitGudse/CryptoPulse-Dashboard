import { useState } from "react";

export default function TradePanel() {
    const [amount, setAmount] = useState("");

    return (
        <div className="card">
            <h3>Trade</h3>
            <input value={amount} onchange={e => setAmount(e.target.value)} placeholder="Amount" />
            <button>Buy</button>
            <button>Sell</button>
        </div>
    );
}