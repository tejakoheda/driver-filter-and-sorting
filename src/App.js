import React, { useState } from "react";

function SimplePromoSearchFilter() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterActive, setFilterActive] = useState("all");

  // Sample promotions
  const promos = [
    { id: 1, code: "SAVE10", type: "percent", active: true },
    { id: 2, code: "WELCOME50", type: "flat", active: false },
    { id: 3, code: "NEWUSER20", type: "percent", active: true },
    { id: 4, code: "FESTIVE100", type: "flat", active: true },
  ];

  // Filter logic
  const filteredPromos = promos.filter((p) => {
    const matchesSearch = p.code.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      filterType === "all" ? true : p.type === filterType;

    const matchesActive =
      filterActive === "all"
        ? true
        : filterActive === "true"
        ? p.active
        : !p.active;

    return matchesSearch && matchesType && matchesActive;
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>🔍 Simple Promo Search & Filter</h2>

      {/* Search box */}
      <input
        placeholder="Search by code..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filter by type */}
      <select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
        style={{ marginLeft: 10 }}
      >
        <option value="all">All Types</option>
        <option value="percent">Percent</option>
        <option value="flat">Flat</option>
      </select>

      {/* Filter by active/inactive */}
      <select
        value={filterActive}
        onChange={(e) => setFilterActive(e.target.value)}
        style={{ marginLeft: 10 }}
      >
        <option value="all">All</option>
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>

      <hr />

      <h3>Results</h3>
      {filteredPromos.length === 0 && <p>No promotions found.</p>}

      {filteredPromos.map((p) => (
        <div key={p.id} style={{ marginBottom: 8 }}>
          <strong>{p.code}</strong> — {p.type} —{" "}
          {p.active ? "Active ✔" : "Inactive ❌"}
        </div>
      ))}
    </div>
  );
}

export default SimplePromoSearchFilter;
  