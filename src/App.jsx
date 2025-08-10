import { useState } from "react";
import axios from "axios";

function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");

  const askLLM = async () => {
    try {
      const res = await axios.post("http://localhost:3001/api/ask", {
        prompt: question,
      });
      setResponse(res.data.reply);
    } catch (err) {
      console.error(err);
      setResponse("Error contacting the backend.");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>🤖 Ask the LLM</h1>
      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Type your question here..."
        style={{ width: "300px", padding: "8px" }}
      />
      <br /><br />
      <button onClick={askLLM}>Submit</button>
      <div style={{ marginTop: "20px" }}>
        <strong>Response:</strong>
        <p>{response}</p>
      </div>
    </div>
  );
}

export default App;
