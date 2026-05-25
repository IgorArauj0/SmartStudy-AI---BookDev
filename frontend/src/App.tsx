import { useState } from "react";

function App() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function askAI() {

    if (!question) return;

    setLoading(true);

    try {

      const response = await fetch(
        `http://127.0.0.1:8000/ask?question=${question}`
      );

      const data = await response.json();

      setAnswer(data.answer);

    } catch (error) {

      console.error(error);

      setAnswer("Erro ao conectar com IA");

    }

    setLoading(false);
  }

  return (

    <div style={styles.page}>

      <div style={styles.card}>

        <h1 style={styles.title}>
          SmartStudy AI
        </h1>

        <p style={styles.subtitle}>
          Seu assistente inteligente de estudos
        </p>

        <textarea
          placeholder="Digite sua pergunta..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={styles.textarea}
        />

        <button
          onClick={askAI}
          style={styles.button}
        >
          {loading ? "Pensando..." : "Perguntar"}
        </button>

        <div style={styles.responseBox}>

          {answer || "A resposta da IA aparecerá aqui..."}

        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "#0f172a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "800px",
    background: "#1e293b",
    borderRadius: "20px",
    padding: "40px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "20px",
    boxShadow: "0 0 30px rgba(0,0,0,0.3)",
  },

  title: {
    color: "#ffffff",
    fontSize: "42px",
    margin: 0,
    textAlign: "center" as const,
  },

  subtitle: {
    color: "#94a3b8",
    textAlign: "center" as const,
    marginTop: "-10px",
    marginBottom: "20px",
  },

  textarea: {
    minHeight: "150px",
    borderRadius: "12px",
    border: "none",
    padding: "20px",
    fontSize: "16px",
    resize: "none" as const,
    outline: "none",
    background: "#334155",
    color: "#ffffff",
  },

  button: {
    padding: "16px",
    borderRadius: "12px",
    border: "none",
    background: "#3b82f6",
    color: "#ffffff",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s",
  },

  responseBox: {
    background: "#334155",
    padding: "20px",
    borderRadius: "12px",
    minHeight: "150px",
    color: "#ffffff",
    lineHeight: "1.6",
    whiteSpace: "pre-wrap" as const,
  },
};

export default App;