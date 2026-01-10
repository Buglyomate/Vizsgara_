import React, { useState, useEffect } from "react";
import { nextTicket, checkTicket, getTickets, deleteTicket, updateTicketStatus } from "../api";
import "../index.css";

const services = [
  { code: "A", name: "Általános ügyintézés" },
  { code: "B", name: "Panaszkezelés" },
  { code: "C", name: "Tájékoztatás" }
];

export default function ClerkPanel() {
  const [selectedService, setSelectedService] = useState(null);
  const [ticket, setTicket] = useState(null);
  const [hasWaiting, setHasWaiting] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");

  // 🔁 Ellenőrzés, ha van új ügyfél
  useEffect(() => {
    if (!selectedService || hasWaiting) return;

    const interval = setInterval(async () => {
      try {
        const res = await checkTicket(selectedService.code);
        if (res.hasTicket) setHasWaiting(true);
      } catch {}
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedService, hasWaiting]);

  // 🔁 Összes jegy betöltése
  const loadTickets = async () => {
    try {
      const data = await getTickets();
      setTickets(data.filter(t => t.service === selectedService.code));
    } catch {}
  };

  useEffect(() => {
    if (selectedService) loadTickets();
  }, [selectedService]);

  const handleNext = async () => {
    try {
      const data = await nextTicket(selectedService.code);
      setTicket(data);
      setHasWaiting(false);
      setError("");
      await loadTickets();
    } catch (err) {
      setTicket(null);
      setHasWaiting(false);
      setError(err.response?.data?.detail || "Nincs több várakozó ügyfél");
    }
  };

  const handleDelete = async (id) => {
    await deleteTicket(id);
    await loadTickets();
  };

  const handleStatusChange = async (id, status) => {
    await updateTicketStatus(id, status);
    await loadTickets();
  };

  if (!selectedService) {
    return (
      <div className="clerk-wrapper">
        <div className="clerk-card">
          <h1>Válassz ügytípust</h1>
          {services.map(s => (
            <button
              key={s.code}
              onClick={() => {
                setSelectedService(s);
                setTicket(null);
                setHasWaiting(false);
                setError("");
              }}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="clerk-wrapper">
      <div className="clerk-card">
        <h1>{selectedService.name}</h1>

        {ticket && (
          <>
            <div className="ticket-label">Aktuális jegy</div>
            <div className="ticket-number">{ticket.number}</div>
          </>
        )}

        {hasWaiting ? (
  !ticket && <p className="info">🟢 Új ügyfél érkezett</p>
) : (
  error && <p className="error">{error}</p>
)}

        <button onClick={handleNext}>Következő ügyfél</button>

        <br /><br />
        
        <button onClick={() => setSelectedService(null)}>Vissza az ügytípus választáshoz</button>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Ügyfél</th>
                <th>Szám</th>
                <th>Státusz</th>
                <th>Műveletek</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(t => (
                <tr key={t.id}>
                  <td>{t.user || "Anonim"}</td>
                  <td>{t.number}</td>
                  <td>{t.status}</td>
                  <td>
                    <button onClick={() => handleStatusChange(t.id, "waiting")}>Várakozik</button>
                    <button onClick={() => handleStatusChange(t.id, "in_progress")}>Ügyintézés</button>
                    <button onClick={() => handleStatusChange(t.id, "done")}>Kész</button>
                    <button onClick={() => handleDelete(t.id)}>Törlés</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        
      </div>
    </div>
  );
}
