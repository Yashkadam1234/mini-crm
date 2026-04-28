import { updateLead, deleteLead } from "../services/api";

export default function LeadTable({ leads, refresh }) {

  const handleStatusChange = async (id, status) => {
    await updateLead(id, { status });
    refresh();
  };

  const removeLead = async (id) => {
    await deleteLead(id);
    refresh();
  };

  const badgeColor = (status) => {
    switch (status) {
      case "Interested": return "#f59e0b";
      case "Not Interested": return "#ef4444";
      case "Converted": return "#22c55e";
      default: return "#6b7280";
    }
  };

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Name</th>
          <th style={styles.th}>Phone</th>
          <th style={styles.th}>Source</th>
          <th style={styles.th}>Status</th>
          <th style={styles.th}>Date</th>
          <th style={{ ...styles.th, textAlign: "center" }}>Actions</th>
        </tr>
      </thead>

      <tbody>
        {leads.map((lead) => (
          <tr key={lead.id}>

            <td style={styles.td}>{lead.name}</td>
            <td style={styles.td}>{lead.phone}</td>
            <td style={styles.td}>{lead.source}</td>

            <td style={styles.td}>
              <select
                value={lead.status}
                onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                style={{
                  background: badgeColor(lead.status),
                  color: "white",
                  border: "none",
                  padding: "5px",
                  borderRadius: "6px"
                }}
              >
                <option value="Interested">Interested</option>
                <option value="Not Interested">Not Interested</option>
                <option value="Converted">Converted</option>
              </select>
            </td>

            <td style={styles.td}>
              {new Date(lead.created_at).toLocaleDateString()}
            </td>

            <td style={{ ...styles.td, textAlign: "center" }}>
              <button
                onClick={() => removeLead(lead.id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "white"
  },

  th: {
    textAlign: "left",
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
    background: "#f9fafb"
  },

  td: {
    textAlign: "left",
    padding: "12px",
    borderBottom: "1px solid #f1f5f9"
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};