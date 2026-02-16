import { useState } from "react";

export default function App() {
  const [menuText, setMenuText] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyzeMenu() {
    setLoading(true);
    setResult("");

    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        menuText,
        guestCount,
      }),
    });

    const data = await response.json();
    setResult(JSON.stringify(data, null, 2));
    setLoading(false);
  }

  return (
    <div style={{ padding: 20, maxWidth: 600 }}>
      <h1>Chef Log</h1>

      <textarea
        placeholder="כתבי כאן את התפריט"
        value={menuText}
        onChange={(e) => setMenuText(e.target.value)}
        rows={6}
        style={{ width: "100%" }}
      />

      <input
        placeholder="כמות סועדים"
        value={guestCount}
        onChange={(e) => setGuestCount(e.target.value)}
        style={{ width: "100%", marginTop: 10 }}
      />

      <button
        onClick={analyzeMenu}
        disabled={loading}
        style={{ marginTop: 10 }}
      >
        {loading ? "מנתח..." : "נתח תפריט"}
      </button>

      <pre style={{ marginTop: 20 }}>{result}</pre>
    </div>
  );
}
