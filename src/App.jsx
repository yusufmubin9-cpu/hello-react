import React, { useState } from "react";

function App() {
  const [message, setMessage] = useState("Hello");

  return (
    <div>
      <h1>{message}</h1>
      <button onClick={() => setMessage("Welcome Mubin!")}>
        Click Me
      </button>
    </div>
  );
}

export default App;