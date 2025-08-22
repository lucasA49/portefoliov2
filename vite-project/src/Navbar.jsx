function Navbar({ darkMode, toggleDarkMode }) {
  console.log("🔧 Navbar render - darkMode:", darkMode);

  const handleClick = () => {
    console.log("👆 CLICK sur toggle!");
    console.log("👆 toggleDarkMode existe?", !!toggleDarkMode);
    
    if (toggleDarkMode) {
      toggleDarkMode();
      console.log("👆 Fonction appelée!");
    } else {
      console.error("❌ toggleDarkMode n'existe pas!");
    }
  };

  return (
    <nav style={{
      padding: "1rem 2rem",
      backgroundColor: darkMode ? "#2a2a2a" : "#fff",
      color: darkMode ? "#f5f5f5" : "#1a1a1a",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      transition: "all 0.3s ease",
      boxShadow: darkMode 
        ? "0 2px 10px rgba(0,0,0,0.3)" 
        : "0 2px 10px rgba(0,0,0,0.1)",
    }}>
      <div style={{ 
        fontSize: "1.5rem", 
        fontWeight: "bold",
        color: darkMode ? "#FFD43B" : "#007BFF"
      }}>
        {darkMode ? "🌙" : "☀️"} Mon App
      </div>

      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {/* Ajoutez ici vos liens de navigation si vous en avez */}
        
        {/* Toggle Dark Mode */}
        <div 
          style={{
            width: "60px",
            height: "30px",
            backgroundColor: darkMode ? "#4a4a4a" : "#e0e0e0",
            borderRadius: "15px",
            position: "relative",
            cursor: "pointer",
            transition: "all 0.3s ease",
            border: `2px solid ${darkMode ? "#666" : "#ccc"}`,
          }}
          onClick={handleClick}
        >
          <div style={{
            width: "24px",
            height: "24px",
            backgroundColor: darkMode ? "#FFD43B" : "#007BFF",
            borderRadius: "50%",
            position: "absolute",
            top: "1px",
            left: darkMode ? "32px" : "1px",
            transition: "all 0.3s ease",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}></div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;