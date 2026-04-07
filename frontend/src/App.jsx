import { BrowserRouter, Routes, Route } from "react-router-dom";
import DonationForm from "./components/DonationForm";
import AdminPanel from "./components/AdminPanel";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<DonationForm />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
