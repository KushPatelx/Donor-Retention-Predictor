import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AdminPanel() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/admin/donors"
        );
        setDonors(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDonors();
  }, []);

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h2>NGO Admin Dashboard (AI Insights)</h2>
        <Link to="/">
          <button className="cancel-btn">Back to Form</button>
        </Link>
      </div>

      <p className="subtitle">
        Detailed overview of donors with AI predictions and contact info.
      </p>

      {loading ? (
        <p>Loading AI insights...</p>
      ) : donors.length === 0 ? (
        <p>No donations logged yet. Go to the form and submit a test donation!</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Donor Name & Email</th>
                <th>Type & Specific Details</th>
                <th>City & Reason</th>
                <th>Amount & Freq.</th>
                <th>80G / CSR</th>
                <th>Target for Next Mail? (AI)</th>
                <th>AI Insight</th>
              </tr>
            </thead>
            <tbody>
              {donors.map((donor, index) => (
                <tr key={index}>
                  
                  {/* Name and Email Column */}
                  <td>
                    <strong>{donor.name}</strong><br />
                    <span style={{ fontSize: "0.85em", color: "#555" }}>{donor.email}</span>
                  </td>

                  {/* Smart Details Column: Changes based on Individual vs Organization */}
                  <td>
                    <span className="badge" style={{ backgroundColor: "#e2e8f0", color: "#333", marginBottom: "4px", display: "inline-block" }}>
                      {donor.donor_type}
                    </span><br />
                    <span style={{ fontSize: "0.85em" }}>
                      {donor.donor_type === "Individual" 
                        ? `Age: ${donor.age || 'N/A'} | ${donor.profession || 'N/A'} | ${donor.income_range || 'N/A'}`
                        : `Years: ${donor.years_in_operation || 'N/A'} | ${donor.org_sector || 'N/A'}`
                      }
                    </span>
                  </td>

                  {/* City and Reason Column */}
                  <td>
                    <strong>{donor.city}</strong><br />
                    <span style={{ fontSize: "0.85em", color: "#666" }}>{donor.donation_reason}</span>
                  </td>

                  {/* Amount and Frequency Column */}
                  <td>
                    <strong>₹{donor.total_amount_donated}</strong><br />
                    <span style={{ fontSize: "0.85em" }}>{donor.frequency}</span>
                  </td>

                  {/* Tax & CSR Info */}
                  <td>
                    {donor.donor_type === "Individual" ? (
                      donor.requested_80g ? "Needs 80G ✅" : "No 80G ❌"
                    ) : (
                      donor.is_csr_budget ? "CSR Funds ✅" : "Not CSR ❌"
                    )}
                  </td>

                  {/* AI Prediction Badge */}
                  <td>
                    <span
                      className={`badge ${donor.prediction === 1 ? "yes" : "no"}`}
                    >
                      {donor.prediction === 1 ? "YES (Send Email)" : "NO (Skip)"}
                    </span>
                  </td>

                  {/* AI Insight */}
                  <td style={{ maxWidth: "200px", fontSize: "0.9em" }}>
                    {donor.ai_message || "N/A"}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;