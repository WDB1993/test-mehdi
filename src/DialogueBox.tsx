export default function DialogueBox({ text }: { text: string }) {
  return (
    <div style={{
      marginTop: "20px",
      padding: "20px",
      backgroundColor: "white",
      border: "3px solid black",
      borderRadius: "20px",
      fontWeight: "bold",
      textAlign: "center"
    }}>
      {text}
      {/* Petit triangle ajouté manuellement ici pour tester */}
      <div style={{
        width: "0", height: "0",
        borderLeft: "10px solid transparent",
        borderRight: "10px solid transparent",
        borderTop: "10px solid black",
        margin: "15px auto 0 auto"
      }}></div>
    </div>
  );
}