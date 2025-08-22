function DarkModeApp({ darkMode }) {
  console.log("DarkModeApp reçoit darkMode:", darkMode);

  return (
    <div style={{
      minHeight: "calc(100vh - 80px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: darkMode ? "#1a1a1a" : "#f5f5f5",
      color: darkMode ? "#f5f5f5" : "#1a1a1a",
      transition: "all 0.3s ease",
      padding: "20px",
    }}>
      <div style={{
        textAlign: "center",
        padding: "30px",
        backgroundColor: darkMode ? "#2a2a2a" : "#fff",
        borderRadius: "12px",
        boxShadow: darkMode 
          ? "0 4px 20px rgba(0,0,0,0.3)" 
          : "0 4px 20px rgba(0,0,0,0.1)",
      }}>
        <h1 style={{
          fontSize: "2rem",
          marginBottom: "20px",
          color: darkMode ? "#FFD43B" : "#007BFF",
        }}>
          {darkMode ? "🌙 Mode Sombre" : "☀️ Mode Clair"}
        </h1>
        <p>Le thème change avec le toggle dans la navbar !</p>
        <button style={{
          padding: "12px 24px",
          marginTop: "20px",
          borderRadius: "8px",
          border: "none",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer",
          backgroundColor: darkMode ? "#FFD43B" : "#007BFF",
          color: darkMode ? "#1a1a1a" : "#fff",
          transition: "all 0.3s ease",
        }}>
          Bouton Test
        </button>
      </div>
    </div>
  );
}

export default DarkModeApp;