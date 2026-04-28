const db = require("../db");

// ➕ ADD LEAD (clean version)
const addLead = async (req, res) => {
  try {
    const { name, phone, source } = req.body;

    if (!name || !phone) {
      return res.status(400).json({
        error: "Name and phone are required"
      });
    }

    const allowedSources = ["Call", "WhatsApp", "Field"];
    const cleanSource = allowedSources.includes(source) ? source : "Call";

    const result = await db.query(
      `INSERT INTO leads (name, phone, status, source)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        name.trim(),
        phone.trim(),
        "Interested",
        cleanSource
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📄 GET LEADS
const getLeads = async (req, res) => {
  try {
    const { search, status } = req.query;

    let query = "SELECT * FROM leads WHERE 1=1";
    let values = [];
    let idx = 1;

    if (search) {
      query += ` AND name ILIKE $${idx}`;
      values.push(`%${search}%`);
      idx++;
    }

    if (status) {
      query += ` AND status = $${idx}`;
      values.push(status);
      idx++;
    }

    query += " ORDER BY created_at DESC";

    const result = await db.query(query, values);
    res.json(result.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ UPDATE STATUS
const updateLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatus = ["Interested", "Not Interested", "Converted"];
    const cleanStatus = allowedStatus.includes(status) ? status : "Interested";

    const result = await db.query(
      `UPDATE leads
       SET status = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [cleanStatus, id]
    );

    res.json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ❌ DELETE LEAD
const deleteLead = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM leads WHERE id = $1", [id]);

    res.json({ message: "Lead deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addLead,
  getLeads,
  updateLeadStatus,
  deleteLead
};