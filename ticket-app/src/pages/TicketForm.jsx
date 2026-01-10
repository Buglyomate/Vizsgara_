import React, { useState } from "react";
import { createTicket } from "../api";

const services = [
  { code: "A", name: "Általános ügyintézés" },
  { code: "B", name: "Panaszkezelés" },
  { code: "C", name: "Tájékoztatás" }
];

export default function TicketForm() {
  const [ticket, setTicket] = useState(null);

  const handleClick = async (service) => {
    const data = await createTicket(service);
    setTicket(data);

    // 1,5 másodperc után eltüntetjük a ticketet
    setTimeout(() => {
      setTicket(null);
    }, 1500);
  };

  return (
    <div className="fullscreen">
      <div className="card">
        {ticket ? (
          <>
            <h2>Az Ön sorszáma</h2>
            <h1 style={{ fontSize: "5rem" }}>{ticket.number}</h1>
            <p>{ticket.service_display}</p>
            <p>Kérjük, várjon...</p>
          </>
        ) : (
          <>
            <h1>Válasszon ügytípust</h1>
            {services.map((s) => (
              <button key={s.code} onClick={() => handleClick(s.code)}>
                {s.name}
              </button>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
