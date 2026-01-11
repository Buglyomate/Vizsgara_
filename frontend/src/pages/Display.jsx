import React, { useEffect, useState } from "react";
import { getTickets } from "../api";
import "../index.css";

import { setAuthToken } from "../api";

setAuthToken("4c8206f8cc8a250f212dc23b0ffa3c72561f6433");

export default function Display() {
  const [tickets, setTickets] = useState([]);

  const load = async () => {
    try {
      const data = await getTickets();
      setTickets(data);
    } catch {}
  };

  useEffect(() => {
    load();
    const i = setInterval(load, 3000);
    return () => clearInterval(i);
  }, []);

  const current = tickets.filter(t => t.status === "in_progress");
  const waiting = tickets.filter(t => t.status === "waiting");

  return (
    <div className="display-wrapper">

      <div className="display-section">
        {current.length === 0 && <p>—</p>}
        {current.map(t => (
          <div key={t.id} className="display-ticket">
            {t.service_display}-{t.number}
          </div>
        ))}
      </div>
    </div>
  );
}
