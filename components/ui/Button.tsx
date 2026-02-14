
export function Button({ label }) {
  return (
    <button
      style={{
        padding: "8px 16px",
        background: "#111",
        color: "white",
        borderRadius: "6px",
        border: "none",
        marginTop: "8px"
      }}
    >
      {label}
    </button>
  );
}
