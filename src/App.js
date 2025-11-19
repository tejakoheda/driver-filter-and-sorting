import  { useState } from "react";

export default function DriverEditExample() {
  // Initial driver list
  const [drivers, setDrivers] = useState([
    { id: 1, name: "Amit", phone: "9876543210", vehicle: "bike" },
    { id: 2, name: "Sita", phone: "9123456789", vehicle: "car" },
    { id: 3, name: "rama", phone: "3416354646", vehicle: "auto" },

  ]);

  // This will store driver data when editing
  const [editDriver, setEditDriver] = useState(null);

  // Load driver data into the form
  const startEdit = (driver) => {
    setEditDriver({ ...driver }); // create a copy
  };

  // Save edited data
  const saveChanges = () => {
    if (!editDriver.name || !editDriver.phone) {
      alert("Fill all fields!");
      return;
    }

    // Update the drivers list
    setDrivers(
      drivers.map((d) =>
        d.id === editDriver.id ? editDriver : d
      )
    );

    // Clear form
    setEditDriver(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>👤 Topic 2: Profile Management (Edit Driver)</h2>

      <h3>Driver List</h3>

      {drivers.map((d) => (
        <div
          key={d.id}
          style={{
            border: "1px solid #ccc",
            padding: 8,
            marginBottom: 8,
          }}
        >
          <strong>{d.name}</strong> — {d.phone} — {d.vehicle}
          <button
            onClick={() => startEdit(d)}
            style={{ marginLeft: 10 }}
          >
            Edit
          </button>
        </div>
      ))}

      {/* Show edit form only when editing */}
      {editDriver && (
        <div style={{ marginTop: 20 }}>
          <h3>Edit Driver</h3>

          {/* Name */}
          <input
            value={editDriver.name}
            onChange={(e) =>
              setEditDriver({ ...editDriver, name: e.target.value })
            }
          />

          {/* Phone */}
          <input
            value={editDriver.phone}
            onChange={(e) =>
              setEditDriver({ ...editDriver, phone: e.target.value })
            }
            style={{ marginLeft: 10 }}
          />

          {/* Vehicle */}
          <select
            value={editDriver.vehicle}
            onChange={(e) =>
              setEditDriver({ ...editDriver, vehicle: e.target.value })
            }
            style={{ marginLeft: 10 }}
          >
            <option value="bike">Bike</option>
            <option value="car">Car</option>
            <option value="auto">Auto</option>
          </select>

          <button onClick={saveChanges} style={{ marginLeft: 10 }}>
            Save
          </button>

          <button
            onClick={() => setEditDriver(null)}
            style={{ marginLeft: 10 }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
