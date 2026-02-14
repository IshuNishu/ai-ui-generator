
export function Modal({ children }) {
  return (
    <div
      style={{
        position: "fixed",
        top: "20%",
        left: "50%",
        transform: "translateX(-50%)",
        background: "white",
        padding: "20px",
        border: "1px solid #ccc"
      }}
    >
      {children}
    </div>
  );
}
