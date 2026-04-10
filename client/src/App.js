import { useState } from "react";

function App() {
  const [faceShape, setFaceShape] = useState("");
  const [result, setResult] = useState([]);

  const getRecommendation = async () => {
    const res = await fetch("http://localhost:5000/recommend", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ faceShape }),
    });

    const data = await res.json();
    setResult(data.styles);
  };

  return (
    <div>
      <h1>ShineUp ✨</h1>

      {/* 🔽 DROPDOWN */}
      <select onChange={(e) => setFaceShape(e.target.value)}>
        <option value="">Select Face Shape</option>
        <option value="round">Round</option>
        <option value="oval">Oval</option>
      </select>

      <br /><br />

      <button onClick={getRecommendation}>
        Get Styles
      </button>

      <ul>
        {result.map((style, index) => (
          <li key={index}>{style}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;