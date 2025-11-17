import  { useState } from "react";

function PromoCRUD() {
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [promos, setPromos] = useState([]);

  const addPromo = () => {
    if (!code || !discount) {
      alert("Enter both code & discount!");
      return;
    }

    const newPromo = {
      id: Date.now(),          // unique id
      code,
      discount,
    };

    setPromos([...promos, newPromo]);

    setCode("");
    setDiscount("");
  };

  const deletePromo = (id) => {
    setPromos(promos.filter((promo) => promo.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🎟️ Promo CRUD (Very Small Example)</h2>

      <input
        placeholder="Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <input
        type="number"
        placeholder="Discount"
        value={discount}
        onChange={(e) => setDiscount(e.target.value)}
        style={{ marginLeft: 10 }}
      />

      <button onClick={addPromo} style={{ marginLeft: 10 }}>
        Add
      </button>

      <hr />

      <h3>Promo List</h3>
      {promos.length === 0 && <p>No promos added</p>}

      {promos.map((promo) => (
        <div key={promo.id} style={{ marginBottom: 8 }}>
          <strong>{promo.code}</strong> - {promo.discount}%
          <button
            onClick={() => deletePromo(promo.id)}
            style={{ marginLeft: 10 }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default PromoCRUD;
