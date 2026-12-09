import { useState } from 'react'

const API ="http://localhost:8000";

export default function App() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [result, setResult] = useState("");

  const send = async () => {
    try {
      const res = await fetch(`${API}/api/data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error(res.status);
      setStatus("Отправлено");
      setText("");
    } catch (e) {
      setStatus("Ошибка отправки: " + e.message);
    }
  };

  const load = async () => {
    try {
      const res = await fetch(`${API}/api/data`);
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      setResult(data.content);
      setStatus("Данные получены");
    } catch (e) {
      setStatus("Ошибка получения: " + e.message);
    }
  };


  return (
    <div style={{ maxWidth: 400, margin: "50px auto", fontFamily: "sans-serif" }}>
      <h2>Работа с data.txt</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Введите текст"
          style={{ flex: 1, padding: 5 }}
        />
        <button onClick={send} style={{ padding: "5px 10px" }}>
          Отправить
        </button>
      </div>

      <div style={{ marginTop: 15 }}>
        <button onClick={load} style={{ padding: "5px 10px", width: "100%" }}>
          Получить содержимое файла
        </button>
      </div>

      <textarea
        readOnly
        value={result}
        rows={8}
        style={{ width: "100%", marginTop: 10, padding: 5, boxSizing: "border-box" }}
        placeholder="Здесь появится полное содержимое файла"
      />

      <p>{status}</p>
    </div>
  );
}