import React, { useState } from "react";

function DashboardUser() {
  // Hardcoded stores
  const [stores] = useState([
    { id: 1, name: "Medical Store" },
    { id: 2, name: "Jewellery Shop" },
    { id: 3, name: "Grocery Mart" },
  ]);

  // Ratings state
  const [ratings, setRatings] = useState({});
  const [submitted, setSubmitted] = useState({});

  const handleRatingChange = (storeId, value) => {
    setRatings({ ...ratings, [storeId]: value });
  };

  const handleSubmit = (storeId) => {
    if (!ratings[storeId]) {
      alert("Please select a rating before submitting.");
      return;
    }
    setSubmitted({ ...submitted, [storeId]: ratings[storeId] });
    alert(`Submitted rating ${ratings[storeId]} for store ID ${storeId}`);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <h2 style={{ color: "#333", marginBottom: "10px" }}>User Dashboard</h2>
        <p style={{ color: "#555", marginBottom: "20px" }}>
          Browse stores and give ratings
        </p>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#eef2f7", color: "#333" }}>
              <th style={{ padding: "10px", borderBottom: "2px solid #ccc" }}>
                Store
              </th>
              <th style={{ padding: "10px", borderBottom: "2px solid #ccc" }}>
                Your Rating
              </th>
              <th style={{ padding: "10px", borderBottom: "2px solid #ccc" }}>
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {stores.map((store) => (
              <tr key={store.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "10px" }}>{store.name}</td>
                <td style={{ padding: "10px" }}>
                  <select
                    style={{
                      padding: "6px 10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                    }}
                    value={ratings[store.id] || ""}
                    onChange={(e) =>
                      handleRatingChange(store.id, e.target.value)
                    }
                  >
                    <option value="">Select</option>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </td>
                <td style={{ padding: "10px" }}>
                  <button
                    onClick={() => handleSubmit(store.id)}
                    style={{
                      backgroundColor: "#4CAF50",
                      color: "white",
                      padding: "6px 12px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Submit
                  </button>
                  {submitted[store.id] && (
                    <span
                      style={{
                        marginLeft: "10px",
                        color: "#4CAF50",
                        fontWeight: "bold",
                      }}
                    >
                      ✔ Submitted
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardUser;
