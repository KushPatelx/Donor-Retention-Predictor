import { useState } from "react";
import SurveyModal from "./SurveyModal";

function DonationForm() {
  const [showModal, setShowModal] = useState(false);
  const [donorBasicInfo, setDonorBasicInfo] = useState({
    name: "",
    email: "",
    amount: "",
  });

  const handleDonationSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <div className="donation-page">
      <div className="header-text">
        <h1>Support Our Mission</h1>
        <p>Your small contribution can provide shelter and a new life to someone in need.</p>
      </div>

      <div className="main-content">
        <div className="left-panel">
          <div className="bank-card">
            <h3>🏦 Bank Details</h3>
            <p className="label">ACCOUNT NAME</p>
            <h4>Ma Aastha Samajik Vikas Seva Sanstha</h4>
            <p className="label">ACCOUNT NUMBER</p>
            <h2 className="account-no">1234 5678 9012</h2>
            <div className="bank-footer">
              <div>
                <p className="label">IFSC</p>
                <p>SBIN000XXXX</p>
              </div>
              <div>
                <p className="label">BANK</p>
                <p>SBI, Ghansoli</p>
              </div>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="form-card">
            <h2>Log Donation</h2>
            <p className="subtitle">Payment karne ke baad details yahan bharein.</p>
            <form onSubmit={handleDonationSubmit}>
              <div className="input-group">
                <label>DONOR NAME</label>
                <input
                  type="text" placeholder="Your Name" required
                  onChange={(e) => setDonorBasicInfo({ ...donorBasicInfo, name: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label>PHONE / EMAIL</label>
                <input
                  type="text" placeholder="For tax receipt" required
                  onChange={(e) => setDonorBasicInfo({ ...donorBasicInfo, email: e.target.value })}
                />
              </div>
              <div className="input-group row">
                <div className="half-width">
                  <label>AMOUNT (₹)</label>
                  <input
                    type="number" placeholder="500" required
                    onChange={(e) => setDonorBasicInfo({ ...donorBasicInfo, amount: e.target.value })}
                  />
                </div>
                <div className="half-width">
                  <label>MODE OF PAYMENT</label>
                  <select>
                    <option>UPI</option>
                    <option>Bank Transfer</option>
                    <option>Cash</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="submit-btn">
                Confirm & Notify NGO
              </button>
            </form>
          </div>
        </div>
      </div>

      {showModal && (
        <SurveyModal
          basicInfo={donorBasicInfo}
          closeModal={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default DonationForm;