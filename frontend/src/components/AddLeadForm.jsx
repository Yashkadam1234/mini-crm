import { useState } from "react";
import { createLead } from "../services/api";

export default function AddLeadForm({ onLeadAdded }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    source: "Call"
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // clear error on typing
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }else if (!/^[A-Za-z ]+$/.test(form.name.trim())) {
    newErrors.name = "Name must contain only letters";
  }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; // ❌ stop submit
    }

    await createLead(form);

    setForm({
      name: "",
      phone: "",
      source: "Call"
    });

    setErrors({});
    onLeadAdded();
  };

  return (
    <div style={styles.card}>
      <h3>➕ Add Lead</h3>

      {/* Name */}
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      {errors.name && <p style={styles.error}>{errors.name}</p>}

      {/* Phone */}
      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
      />
      {errors.phone && <p style={styles.error}>{errors.phone}</p>}

      {/* Source */}
      <select
        name="source"
        value={form.source}
        onChange={handleChange}
      >
        <option value="Call">Call</option>
        <option value="WhatsApp">WhatsApp</option>
        <option value="Field">Field</option>
      </select>

      <button onClick={handleSubmit} style={styles.button}>
        Add Lead
      </button>
    </div>
  );
}

const styles = {
  card: {
    padding: "15px",
    borderRadius: "10px",
    background: "#f3f4f6",
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },

  button: {
    background: "#2563eb",
    color: "white",
    padding: "8px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "5px"
  },

  error: {
    color: "red",
    fontSize: "12px",
    margin: "0 0 5px 0"
  }
};