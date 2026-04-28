export default function SearchBar({ search, setSearch, status, setStatus }) {
  return (
    <div style={styles.wrapper}>

      {/* 🔍 Search Input */}
      <input
        type="text"
        placeholder="🔍 Search leads..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      {/* 🎯 Status Filter */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={styles.select}
      >
        <option value="">All Status</option>
        <option value="Interested">Interested</option>
        <option value="Not Interested">Not Interested</option>
        <option value="Converted">Converted</option>
      </select>

    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    alignItems: "center"
  },

  input: {
    padding: "10px",
    width: "260px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    outline: "none"
  },

  select: {
    padding: "10px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    cursor: "pointer",
    background: "white"
  }
};