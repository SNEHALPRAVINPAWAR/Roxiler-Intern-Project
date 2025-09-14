import React, { useState } from "react";

function DashboardAdmin() {
  // Hardcoded stats
  const stats = {
    userCount: 4,
    storeCount: 3,
    ratingCount: 3,
  };

  // Hardcoded users
  const users = [
    { id: 1, name: "Snehal Pravin Pawar", email: "snehal7278@gmail.com", role: "user" },
    { id: 2, name: "Pravin Pawar", email: "pravin123@gmail.com", role: "user" },
    { id: 3, name: "Ashwini Pravin Pawar", email: "ashuu123@gmail.com", role: "user" },
  ];

  // Hardcoded stores
  const stores = [
    { id: 1, name: "Medical Store", address: "Market Road", avgRating: 4 },
    { id: 2, name: "Jewellery Shop", address: "Main Street", avgRating: 4 },
    { id: 3, name: "Grocery Mart", address: "Station Road", avgRating: 5 },
  ];

  return (
    <div style={{ padding: "20px", backgroundColor: "#f0f4f8", minHeight: "100vh" }}>
      <div
        style={{
          background: "#ffffff",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h2 style={{ marginBottom: "10px", color: "#2d3748" }}>Admin Dashboard</h2>
        <p style={{ color: "#4a5568" }}>Manage users, stores and view overall stats</p>

        {/* Stats */}
        <div style={{ margin: "20px 0", display: "flex", gap: "20px" }}>
          <div style={{ background: "#edf2f7", padding: "15px", borderRadius: "8px", flex: 1 }}>
            <b>Total Users:</b> {stats.userCount}
          </div>
          <div style={{ background: "#edf2f7", padding: "15px", borderRadius: "8px", flex: 1 }}>
            <b>Total Stores:</b> {stats.storeCount}
          </div>
          <div style={{ background: "#edf2f7", padding: "15px", borderRadius: "8px", flex: 1 }}>
            <b>Total Ratings:</b> {stats.ratingCount}
          </div>
        </div>

        {/* Users Table */}
        <h3 style={{ color: "#2d3748", marginTop: "20px" }}>Users</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
          <thead style={{ backgroundColor: "#e2e8f0" }}>
            <tr>
              <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Email</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, index) => (
              <tr
                key={u.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9fafb" : "#fff",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <td style={{ padding: "12px" }}>{u.name}</td>
                <td style={{ padding: "12px" }}>{u.email}</td>
                <td style={{ padding: "12px" }}>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Stores Table */}
        <h3 style={{ color: "#2d3748", marginTop: "20px" }}>Stores</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#e2e8f0" }}>
            <tr>
              <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Address</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Avg Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s, index) => (
              <tr
                key={s.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9fafb" : "#fff",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <td style={{ padding: "12px" }}>{s.name}</td>
                <td style={{ padding: "12px" }}>{s.address}</td>
                <td style={{ padding: "12px" }}>{s.avgRating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardAdmin;
