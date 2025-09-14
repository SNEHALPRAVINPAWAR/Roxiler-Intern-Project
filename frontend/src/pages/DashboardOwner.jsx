import React, { useEffect, useState } from "react";
import API from "../api";

function DashboardOwner() {
  const [ratings, setRatings] = useState([]);
  const [avg, setAvg] = useState(0);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      // Fetch ratings + average
      const res = await API.get("/owner/ratings");
      setRatings(res.data.ratings);
      setAvg(res.data.average);

      // Fetch stores owned by this owner
      const resStores = await API.get("/owner/stores");
      setStores(resStores.data);
    } catch (err) {
      console.error("Error loading owner dashboard:", err);
    }
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <h2 style={{ marginBottom: "10px" }}>Store Owner Dashboard</h2>
        <p style={{ color: "#555" }}>Overview of your stores and ratings</p>

        <h3 style={{ marginTop: "20px" }}>📍 Your Stores</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
          <thead style={{ backgroundColor: "#f1f5f9" }}>
            <tr>
              <th style={{ padding: "10px", textAlign: "left" }}>Store Name</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Address</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={{ padding: "10px" }}>{s.name}</td>
                <td style={{ padding: "10px" }}>{s.address}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 style={{ marginTop: "30px" }}>⭐ Ratings Received</h3>
        <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
          Average Rating: {avg ?? "N/A"}
        </p>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#f1f5f9" }}>
            <tr>
              <th style={{ padding: "10px", textAlign: "left" }}>User</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Rating</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Comment</th>
            </tr>
          </thead>
          <tbody>
            {ratings.map((r) => (
              <tr key={r.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={{ padding: "10px" }}>{r.userName}</td>
                <td style={{ padding: "10px" }}>{r.value}</td>
                <td style={{ padding: "10px" }}>{r.comment || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardOwner;
