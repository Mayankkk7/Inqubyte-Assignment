import { useEffect, useState } from "react";
import { fetchSweets, addSweet } from "../services/api";
import SweetCard from "../components/SweetCard";

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const role = localStorage.getItem("role");

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: ""
  });

  useEffect(() => {
    fetchSweets().then(setSweets);
  }, []);

  const handleAdd = async () => {
    await addSweet(form);
    setSweets(await fetchSweets());
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>🍬 Sweet Shop</h1>

      {role === "ADMIN" && (
        <div style={styles.adminBox}>
          <h3>Add Sweet (Admin)</h3>
          <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Category" onChange={e => setForm({ ...form, category: e.target.value })} />
          <input placeholder="Price" type="number" onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
          <input placeholder="Quantity" type="number" onChange={e => setForm({ ...form, quantity: Number(e.target.value) })} />
          <button onClick={handleAdd}>Add Sweet</button>
        </div>
      )}

      <div style={styles.grid}>
        {sweets.map(s => (
          <SweetCard key={s._id} sweet={s} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 20,
    marginTop: 20
  },
  adminBox: {
    background: "#eef2ff",
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    maxWidth: 400
  }
};
