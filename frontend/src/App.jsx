import { useEffect, useState } from "react";
import { getLeads } from "./services/api";

import AddLeadForm from "./components/AddLeadForm";
import LeadTable from "./components/LeadTable";
import DashboardCards from "./components/DashboardCards";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  // Fetch leads with filters
  const fetchLeads = async () => {
    try {
      const res = await getLeads({
        search: search,
        status: status
      });
      setLeads(res.data);
    } catch (err) {
      console.error("Error fetching leads:", err);
    }
  };

  // Load data when search or filter changes
  useEffect(() => {
    fetchLeads();
  }, [search, status]);

  return (
    <div style={styles.container}>

      <h1 style={styles.title}> Mini CRM Dashboard</h1>

      {/*  Dashboard Summary */}
      <DashboardCards leads={leads} />

      {/*  Search + Filter */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      {/* Add Lead Form */}
      <AddLeadForm onLeadAdded={fetchLeads} />

      {/*Leads Table */}
      <LeadTable leads={leads} refresh={fetchLeads} />

    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "1100px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
    background: "#f9fafb",
    minHeight: "100vh"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#111827"
  }
};