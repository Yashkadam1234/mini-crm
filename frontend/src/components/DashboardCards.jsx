export default function DashboardCards({ leads }) {
  const total = leads.length;
  const interested = leads.filter(l => l.status === "Interested").length;
  const notInterested = leads.filter(l => l.status === "Not Interested").length;
  const converted = leads.filter(l => l.status === "Converted").length;

  return (
    <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>

      <Card title="Total" value={total} color="#3b82f6" />
      <Card title="Interested" value={interested} color="#f59e0b" />
      <Card title="Not Interested" value={notInterested} color="#ef4444" />
      <Card title="Converted" value={converted} color="#22c55e" />

    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div style={{
      flex: 1,
      padding: "15px",
      borderRadius: "10px",
      background: color,
      color: "white"
    }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}