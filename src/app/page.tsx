import { getCapabilities } from "@/lib/config";

export const dynamic = "force-dynamic";

export default function Home() {
  const caps = getCapabilities();
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 32, maxWidth: 680, lineHeight: 1.5 }}>
      <h1>Forex Intelligence</h1>
      <p>
        <strong>Paper-only.</strong> Milestone&nbsp;1 — historical EUR/USD scanner &amp;
        decision log. No real-money execution exists.
      </p>
      <p>Reproducibility before profitability. Status of configured capabilities:</p>
      <ul>
        {Object.entries(caps).map(([k, v]) => (
          <li key={k}>
            {k}: <strong>{v ? "connected" : "not connected"}</strong>
          </li>
        ))}
      </ul>
      <p style={{ color: "#666", fontSize: 14 }}>
        Not connected is expected until environment variables are set (see
        <code> .env.example</code>).
      </p>
    </main>
  );
}
