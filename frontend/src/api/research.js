const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export function streamResearch(topic, { onEvent, onError }) {
  const url = `${API_BASE_URL}/research/stream?topic=${encodeURIComponent(topic)}`;
  const eventSource = new EventSource(url);

  eventSource.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onEvent(data);
      if (data.type === "result" || data.type === "error") {
        eventSource.close();
      }
    } catch {
      onError("Failed to parse server event.");
      eventSource.close();
    }
  };

  eventSource.onerror = () => {
    onError("Connection to research server lost.");
    eventSource.close();
  };

  return () => eventSource.close();
}
