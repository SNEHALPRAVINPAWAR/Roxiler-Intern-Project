import React from "react";

function StoresList() {
  const stores = [
    { id: 1, name: "Medical Store", address: "Main Road, Sangali" },
    { id: 2, name: "Jewellery Shop", address: "MG Road, Pune" },
    { id: 3, name: "Grocery Mart", address: "Market Street, Kolhapur" },
  ];

  return (
    <div style={{ padding: "20px", backgroundColor: "#f0f4f8", minHeight: "100vh" }}>
      <div
        style={{
          background: "#ffffff",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <h2 style={{ marginBottom: "10px", color: "#2d3748" }}>Stores</h2>
        <p style={{ color: "#4a5568", marginBottom: "20px" }}>
          Browse the available stores and their addresses
        </p>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <thead style={{ backgroundColor: "#e2e8f0" }}>
            <tr>
              <th
                style={{
                  padding: "12px",
                  textAlign: "left",
                  color: "#2d3748",
                  fontWeight: "600",
                }}
              >
                Store Name
              </th>
              <th
                style={{
                  padding: "12px",
                  textAlign: "left",
                  color: "#2d3748",
                  fontWeight: "600",
                }}
              >
                Address
              </th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s, index) => (
              <tr
                key={s.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9fafb" : "#ffffff",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <td style={{ padding: "12px", color: "#2d3748" }}>{s.name}</td>
                <td style={{ padding: "12px", color: "#4a5568" }}>{s.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StoresList;
