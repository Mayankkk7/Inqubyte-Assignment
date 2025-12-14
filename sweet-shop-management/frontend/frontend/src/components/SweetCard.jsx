export default function SweetCard({ sweet }) {
  return (
    <div style={styles.card}>
      <h3>{sweet.name}</h3>
      <p>{sweet.category}</p>
      <p><b>₹{sweet.price}</b></p>

      <button disabled={sweet.quantity === 0}>
        {sweet.quantity === 0 ? "Out of Stock" : "Purchase"}
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    padding: 16,
    borderRadius: 10,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: 220
  }
};
