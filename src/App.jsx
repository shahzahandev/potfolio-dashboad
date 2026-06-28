import ContactDashboard from "./component/ContactDashboard"
import { useEffect, useState } from "react";

function App() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const getClients = async () => {
    try {
      setLoading(true);

      const response = await fetch("https://protfoliodata-2.onrender.com/api/client/allClient");
      const result = await response.json();

      if (result.success) {
        setClients(result.data);
      } else {
        setError(result.message || "Client data load failed");
      }
    } catch (err) {
      setError("Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getClients();
  }, []);

  
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50">
        <p className="text-lg font-semibold text-slate-700">Loading clients...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50">
        <div className="rounded-lg border border-red-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-xl font-bold text-red-600">Error</h2>
          <p className="mt-2 text-slate-600">{error}</p>

          <button
            onClick={getClients}
            className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return <ContactDashboard records={clients} />;
}

export default App;