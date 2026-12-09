function ConfirmDeleteModal({ item, onConfirm, onCancel }) {
  if (!item) return null;

useEffect(() => {
  const controller = new AbortController();

  const loadNews = async () => {
    setLoading(true);
    setServerError("");

    try {
      const res = await fetch("/api/news", {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        signal: controller.signal,
      });

      
      // HTTP Error Handling
      if (!res.ok) {
        throw new Error(
          `Server Error: ${res.status} ${res.statusText}`
        );
        
      }

      // JSON Parsing Error Handling
      let payload;

      try {
        payload = await res.json();
      } catch {
        throw new Error("Invalid server response.");
      }

      // Validate API Response
      const liveItems = Array.isArray(payload?.data)
        ? payload.data
        : Array.isArray(payload)
          ? payload
          : null;

      if (!liveItems) {
        throw new Error("Invalid news data received.");
      }

      const backup = fallbackNewsData.map(normalizeNews);
      const live = liveItems.map(normalizeNews);

      // Live data gets priority over fallback data
      const unique = new Map();

      [...live, ...backup].forEach((item) => {
        if (!unique.has(item.id)) {
          unique.set(item.id, item);
        }
      });

      setNewsData([...unique.values()]);

    } catch (error) {
      if (error.name === "AbortError") return;

      console.error("News API Error:", error);

      // Show fallback data
      setNewsData(fallbackNewsData.map(normalizeNews));

      // User-friendly error messages
      if (!navigator.onLine) {
        setServerError(
          "No internet connection. Showing offline news."
        );
      } else {
        setServerError(
          "Unable to load latest news. Showing available news instead."
        );
      }

    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  loadNews();

  return () => {
    controller.abort();
  };
}, [retryCount]);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onCancel}
    >
      <div
        className="bg-white p-6 rounded-lg shadow-md w-[90%] max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4">Confirm Deletion</h2>
        <p className="text-sm mb-6">
          Are you sure you want to delete the "{item.name}"{" "}
          {item.isDirectory ? "folder" : "file"}?
        </p>
        <div className="flex justify-end gap-2">
          <button
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            onClick={() => onConfirm(item)}
          >
            Yes, Delete
          </button>
          <button
            className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
  type="button"
  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
  onClick={() => onConfirm(item)}
>
  Yes, Delete
</button><button
  type="button"
  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
  onClick={() => onConfirm(item)}
>
  Yes, Delete
</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal;
