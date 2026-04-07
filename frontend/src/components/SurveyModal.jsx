import { useState } from "react";
import axios from "axios";

function SurveyModal({ basicInfo, closeModal }) {
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Default values matching ML Model categories
  const [surveyData, setSurveyData] = useState({
    donor_type: "Individual",
    city: "Thane",
    donation_reason: "Pure Charity",
    frequency: "One-time",

    // Individual fields
    age: "",
    gender: "Male",
    income_range: "Not Earning",
    profession: "Salaried (Private)",
    education: "Graduate",
    requested_80g: false,

    // Organization fields
    org_sector: "IT/Tech",
    years_in_operation: "",
    is_csr_budget: false,
  });

  const handleSurveySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Prepare payload dynamically based on donor_type
    const isIndv = surveyData.donor_type === "Individual";
    const completeData = {
      name: basicInfo.name,
      email: basicInfo.email,
      total_amount_donated: Number(basicInfo.amount),
      donor_type: surveyData.donor_type,
      city: surveyData.city,
      donation_reason: surveyData.donation_reason,
      frequency: surveyData.frequency,

      // Send Individual data only if applicable
      age: isIndv ? Number(surveyData.age) : null,
      gender: isIndv ? surveyData.gender : null,
      income_range: isIndv ? surveyData.income_range : null,
      profession: isIndv ? surveyData.profession : null,
      education: isIndv ? surveyData.education : null,
      requested_80g: isIndv ? surveyData.requested_80g : null,

      // Send Organization data only if applicable
      org_sector: !isIndv ? surveyData.org_sector : null,
      years_in_operation: !isIndv
        ? Number(surveyData.years_in_operation)
        : null,
      is_csr_budget: !isIndv ? surveyData.is_csr_budget : null,
    };

    try {
      await axios.post("http://localhost:3000/api/submit-survey", completeData);
      setSuccessMsg(
        "Thank you! Your AI-analyzed response helps us manage resources better.",
      );
      setTimeout(() => {
        closeModal();
      }, 2000);
    } catch (error) {
      console.error(error);
      alert("Error saving survey.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content wide-modal">
        {successMsg ? (
          <h3 className="success-text">{successMsg}</h3>
        ) : (
          <>
            <h2 className="dark-text">Help us improve! (Optional)</h2>
            <p className="dark-text">
              Fill this quick survey to help Maa Astha scale its impact.
            </p>

            <form onSubmit={handleSurveySubmit}>
              <div className="modal-grid">
                {/* --- COMMON FIELDS --- */}
                <div className="input-group full-width">
                  <label>Donor Type</label>
                  <select
                    onChange={(e) =>
                      setSurveyData({
                        ...surveyData,
                        donor_type: e.target.value,
                      })
                    }
                  >
                    <option>Individual</option>
                    <option>Organization</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>City</label>
                  <select
                    onChange={(e) =>
                      setSurveyData({ ...surveyData, city: e.target.value })
                    }
                  >
                    <option>Mulund</option>
                    <option>Thane</option>
                    <option>Dombivli</option>
                    <option>Kalyan</option>
                    <option>Ulhasnagar</option>
                    <option>Ambernath</option>
                    <option>Badlapur</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>Donation Reason</label>
                  <select
                    onChange={(e) =>
                      setSurveyData({
                        ...surveyData,
                        donation_reason: e.target.value,
                      })
                    }
                  >
                    <option>Pure Charity</option>
                    <option>Tax Saving</option>
                    <option>Birthday/Anniversary</option>
                    <option>Social Media Campaign</option>
                    <option>Event</option>
                    <option>In memory of a loved one</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>Frequency (Intent)</label>
                  <select
                    onChange={(e) =>
                      setSurveyData({
                        ...surveyData,
                        frequency: e.target.value,
                      })
                    }
                  >
                    <option>One-time</option>
                    <option>Monthly</option>
                    <option>Yearly</option>
                  </select>
                </div>

                <hr
                  style={{
                    gridColumn: "1 / -1",
                    width: "100%",
                    margin: "10px 0",
                  }}
                />

                {/* --- CONDITIONAL FIELDS: INDIVIDUAL --- */}
                {surveyData.donor_type === "Individual" && (
                  <>
                    <div className="input-group">
                      <label>Age</label>
                      <input
                        type="number"
                        required
                        onChange={(e) =>
                          setSurveyData({ ...surveyData, age: e.target.value })
                        }
                      />
                    </div>

                    <div className="input-group">
                      <label>Income Range</label>
                      <select
                        value={surveyData.income_range}
                        onChange={(e) =>
                          setSurveyData({
                            ...surveyData,
                            income_range: e.target.value,
                          })
                        }
                      >
                        <option value="Not Earning">Not Earning</option>
                        <option value="Below 5 LPA">Below 5 LPA</option>
                        <option value="5-12 LPA">5-12 LPA</option>
                        <option value=">12 LPA">&gt;12 LPA</option>
                      </select>
                    </div>

                    <div className="input-group">
                      <label>Profession</label>
                      <select
                        value={surveyData.profession}
                        onChange={(e) =>
                          setSurveyData({
                            ...surveyData,
                            profession: e.target.value,
                          })
                        }
                      >
                        <option value="Salaried (Private)">
                          Salaried (Private)
                        </option>
                        <option value="Salaried (Govt)">Salaried (Govt)</option>
                        <option value="Business/Self-Employed">
                          Business/Self-Employed
                        </option>
                        <option value="Student">Student</option>
                        <option value="Retired">Retired</option>
                        <option value="Other / Unemployed">
                          Other / Unemployed
                        </option>
                      </select>
                    </div>

                    <div className="input-group">
                      <label>Education</label>
                      <select
                        onChange={(e) =>
                          setSurveyData({
                            ...surveyData,
                            education: e.target.value,
                          })
                        }
                      >
                        <option>Graduate</option>
                        <option>Masters</option>
                        <option>Doctorate</option>
                        <option>HSC</option>
                        <option>SSC</option>
                        <option>Below SSC</option>
                      </select>
                    </div>

                    <div
                      className="input-group full-width"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <input
                        type="checkbox"
                        id="80g"
                        onChange={(e) =>
                          setSurveyData({
                            ...surveyData,
                            requested_80g: e.target.checked,
                          })
                        }
                      />
                      <label htmlFor="80g" style={{ margin: 0 }}>
                        Require 80G Tax Exemption Receipt?
                      </label>
                    </div>
                  </>
                )}

                {/* --- CONDITIONAL FIELDS: ORGANIZATION --- */}
                {surveyData.donor_type === "Organization" && (
                  <>
                    <div className="input-group">
                      <label>Industry / Sector</label>
                      <select
                        onChange={(e) =>
                          setSurveyData({
                            ...surveyData,
                            org_sector: e.target.value,
                          })
                        }
                      >
                        <option>IT/Tech</option>
                        <option>Real Estate/Construction</option>
                        <option>Pharma/Healthcare</option>
                        <option>Retail/Manufacturing</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="input-group">
                      <label>Years in Operation</label>
                      <input
                        type="number"
                        required
                        onChange={(e) =>
                          setSurveyData({
                            ...surveyData,
                            years_in_operation: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div
                      className="input-group full-width"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <input
                        type="checkbox"
                        id="csr"
                        onChange={(e) =>
                          setSurveyData({
                            ...surveyData,
                            is_csr_budget: e.target.checked,
                          })
                        }
                      />
                      <label htmlFor="csr" style={{ margin: 0 }}>
                        Is this part of your official CSR budget?
                      </label>
                    </div>
                  </>
                )}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn fixed-cancel"
                  onClick={closeModal}
                >
                  Skip
                </button>
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? "Processing via AI..." : "Submit AI Survey"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default SurveyModal;
