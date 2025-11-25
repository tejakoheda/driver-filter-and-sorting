import React, { useMemo, useState } from "react";

/**
 * DriverDataTable
 *
 * Simple "data table" built with plain React:
 * - search (name / phone)
 * - filters (vehicle, active)
 * - column sorting (click headers)
 * - pagination (page size + prev/next)
 *
 * Drop into App.js and export default DriverDataTable.
 */
export default function DriverDataTable() {
  // --- Demo data (in real app fetch from API) ---
  const initialDrivers = [
    {
      id: 1,
      name: "Amit Kumar",
      phone: "9876543210",
      vehicle: "bike",
      active: true,
    },
    {
      id: 2,
      name: "Sita Reddy",
      phone: "9123456789",
      vehicle: "car",
      active: false,
    },
    {
      id: 3,
      name: "Rahul Shenoy",
      phone: "9988776655",
      vehicle: "auto",
      active: true,
    },
    {
      id: 4,
      name: "Priya Verma",
      phone: "9012345678",
      vehicle: "bike",
      active: true,
    },
    {
      id: 5,
      name: "Karan Patel",
      phone: "9112233445",
      vehicle: "car",
      active: false,
    },
    {
      id: 6,
      name: "Rina Das",
      phone: "9001122334",
      vehicle: "auto",
      active: true,
    },
    {
      id: 6,
      name: "Rina Das",
      phone: "9001122334",
      vehicle: "auto",
      active: true,
    },

    {
      id: 6,
      name: "Rina Das",
      phone: "9001122334",
      vehicle: "auto",
      active: true,
    },

    {
      id: 6,
      name: "Rina Das",
      phone: "9001122334",
      vehicle: "auto",
      active: true,
    },

    {
      id: 6,
      name: "Rina Das",
      phone: "9001122334",
      vehicle: "auto",
      active: true,
    },

    {
      id: 6,
      name: "Rina Das",
      phone: "9001122334",
      vehicle: "auto",
      active: true,
    },

    // add more for testing pagination...
  ];

  // --- Controls state ---
  const [search, setSearch] = useState("");
  const [filterVehicle, setFilterVehicle] = useState("all"); // all/bike/car/auto
  const [filterActive, setFilterActive] = useState("all"); // all/true/false

  // sorting state: { key: "name"|"phone"|... , dir: "asc"|"desc" }
  const [sortConfig, setSortConfig] = useState({ key: "name", dir: "asc" });

  // pagination state
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // data (in real use replace with fetched state)
  const drivers = initialDrivers;

  // --- Derived: filtered + sorted data (useMemo for perf) ---
  const processed = useMemo(() => {
    // 1) Filter by search (name or phone)
    const s = search.trim().toLowerCase();
    let list = drivers.filter((d) => {
      if (!s) return true;
      return (
        d.name.toLowerCase().includes(s) || d.phone.toLowerCase().includes(s)
      );
    });

    // 2) Filter by vehicle
    if (filterVehicle !== "all") {
      list = list.filter((d) => d.vehicle === filterVehicle);
    }

    // 3) Filter by active
    if (filterActive === "true") list = list.filter((d) => d.active);
    else if (filterActive === "false") list = list.filter((d) => !d.active);

    // 4) Sort
    if (sortConfig?.key) {
      const { key, dir } = sortConfig;
      list = list.slice().sort((a, b) => {
        const A = String(a[key]).toLowerCase();
        const B = String(b[key]).toLowerCase();
        if (A < B) return dir === "asc" ? -1 : 1;
        if (A > B) return dir === "asc" ? 1 : -1;
        return 0;
      });
    }

    return list;
  }, [drivers, search, filterVehicle, filterActive, sortConfig]);

  // --- Pagination calculations ---
  const total = processed.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // clamp page if filters changed
  if (page > totalPages) setPage(totalPages);
  const startIdx = (page - 1) * pageSize;
  const pageItems = processed.slice(startIdx, startIdx + pageSize);

  // --- Handlers ---
  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        // flip direction
        return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
      } else {
        // new key -> ascending
        return { key, dir: "asc" };
      }
    });
  };

  const clearFilters = () => {
    setSearch("");
    setFilterVehicle("all");
    setFilterActive("all");
    setSortConfig({ key: "name", dir: "asc" });
    setPage(1);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 900 }}>
      <h2>📋 Driver Data Table</h2>

      {/* Controls */}
      <div
        style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}
      >
        <input
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={{ minWidth: 220, padding: "6px 8px" }}
        />

        <select
          value={filterVehicle}
          onChange={(e) => {
            setFilterVehicle(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">All vehicles</option>
          <option value="bike">Bike</option>
          <option value="car">Car</option>
          <option value="auto">Auto</option>
        </select>

        <select
          value={filterActive}
          onChange={(e) => {
            setFilterActive(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">All status</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            gap: 8,
            alignItems: "center",
          }}
        >
          <label style={{ fontSize: 13 }}>Page size:</label>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>

          <button onClick={clearFilters} style={{ marginLeft: 8 }}>
            Clear
          </button>
        </div>
      </div>

      {/* Table */}
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 120px",
            padding: "8px 12px",
            background: "#f7f7f7",
            fontWeight: 600,
          }}
        >
          <div style={{ cursor: "pointer" }} onClick={() => handleSort("name")}>
            Name{" "}
            {sortConfig.key === "name"
              ? sortConfig.dir === "asc"
                ? "▲"
                : "▼"
              : ""}
          </div>
          <div
            style={{ cursor: "pointer" }}
            onClick={() => handleSort("phone")}
          >
            Phone{" "}
            {sortConfig.key === "phone"
              ? sortConfig.dir === "asc"
                ? "▲"
                : "▼"
              : ""}
          </div>
          <div
            style={{ cursor: "pointer" }}
            onClick={() => handleSort("vehicle")}
          >
            Vehicle{" "}
            {sortConfig.key === "vehicle"
              ? sortConfig.dir === "asc"
                ? "▲"
                : "▼"
              : ""}
          </div>
          <div style={{ textAlign: "center" }}>Status</div>
        </div>

        {/* rows */}
        {pageItems.length === 0 ? (
          <div style={{ padding: 20 }}>No drivers match your filters.</div>
        ) : (
          pageItems.map((d) => (
            <div
              key={d.id}
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr 120px",
                padding: "10px 12px",
                borderTop: "1px solid #eee",
                alignItems: "center",
              }}
            >
              <div>{d.name}</div>
              <div>{d.phone}</div>
              <div>{d.vehicle}</div>
              <div style={{ textAlign: "center" }}>
                {d.active ? "Active ✔" : "Inactive ❌"}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 12,
        }}
      >
        <div>
          Showing <strong>{Math.min(total, startIdx + 1)}</strong> –{" "}
          <strong>{Math.min(total, startIdx + pageItems.length)}</strong> of{" "}
          <strong>{total}</strong>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => setPage(1)} disabled={page === 1}>
            « First
          </button>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            ‹ Prev
          </button>
          <span>
            Page {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next ›
          </button>
          <button
            onClick={() => setPage(totalPages)}
            disabled={page === totalPages}
          >
            Last »
          </button>
        </div>
      </div>
    </div>
  );
}
