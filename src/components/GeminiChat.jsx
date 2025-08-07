import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const GeminiChat = () => {
  const [userInput, setUserInput] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "AIzaSyCtB69xLTHyHXoJs53SDYIAJpwoRZ8blDE"; // Replace with your Google Gemini API Key

  const handleSendToAI = async () => {
    if (!userInput.trim()) {
      alert("Please enter a message.");
      return;
    }

    setLoading(true);
    setAiResponse("");

    try {
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const result = await model.generateContent(userInput);
      const response = await result.response;
      const text = await response.text();

      setAiResponse(text);
    } catch (err) {
      console.error("Error communicating with AI:", err);
      setAiResponse("⚠️ Failed to get response from AI.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>🤖 Ask Google Gemini AI</h2>

      <textarea
        style={styles.textarea}
        rows="4"
        placeholder="Type your question here..."
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
      />

      <button
        style={styles.button}
        onClick={handleSendToAI}
        disabled={loading}
      >
        {loading ? "Sending..." : "Send to AI"}
      </button>

      <div style={styles.output}>
        <strong>AI Response:</strong>
        <p>{aiResponse || "Your answer will appear here..."}</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    fontFamily: "Arial",
    backgroundColor: "#fefefe",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    marginBottom: "10px",
    borderRadius: "6px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
  },
  output: {
    marginTop: "20px",
    backgroundColor: "#f4f4f4",
    padding: "15px",
    borderRadius: "6px",
    whiteSpace: "pre-wrap",
  },
};

export default GeminiChat;
