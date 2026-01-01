import React, { useState } from "react";
import { nextTicket } from "../api";
import "../index.css";

const services = [
  { code: "A", name: "Általános ügyintézés" },
  { code: "B", name: "Panaszkezelés" },
  { code: "C", name: "Tájékoztatás" }
];

export default function ClerkPanel() {
  const [selectedService, setSelectedService] = useState(null);
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);

  const handleNext = async () => {
    try {
      const data = await nextTicket(selectedService.code);
      setTicket(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.detail || "Nincs több várakozó ügyfél");
      setTicket(null);
    } finally {
      setHasLoaded(true);
    }
  };

  if (setError) {
    
  }

  if (!selectedService) {
    return (
      <div className="clerk-wrapper">
        <div className="clerk-card">
          <h1 className="clerk-title">Válassz ügytípust</h1>
          {services.map(s => (
            <button
              key={s.code}
              onClick={() => {
                setSelectedService(s);
                setTicket(null);    
                setError("");       
                setHasLoaded(false);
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
        <h1 className="clerk-title">{selectedService.name}</h1>

        {ticket && (
          <>
            <div className="ticket-label">Aktuális jegy</div>
            <div className="ticket-number">{ticket.number}</div>
          </>
        )}



        {error && <p className="error">{error}</p>}

        <button onClick={handleNext}>Következő ügyfél</button>

        <br /><br />

        <button onClick={() => setSelectedService(null)}>
          Vissza az ügytípus választáshoz
        </button>
      </div>
    </div>
  );
}
