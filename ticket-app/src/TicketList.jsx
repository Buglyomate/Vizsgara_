import { useEffect, useState } from "react";
import api from "./api";

function TicketList() {
  const [tickets, setTickets] = useState([]);

  // Jegyek betöltése
  const load = async () => {
    try {
      const res = await api.get("tickets/");
      setTickets(res.data);
    } catch (error) {
      console.error("Hiba a jegyek betöltésekor:", error);
    }
  };

  // Jegy törlése
  const del = async (id) => {
    try {
      await api.delete(`tickets/${id}/`);
      load();
    } catch (error) {
      console.error("Hiba a törléskor:", error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <ul>
      {tickets.map((t) => (
        <li key={t.id}>
          {t.service_display} – {t.number}{" "}
          <button onClick={() => del(t.id)}>Törlés</button>
        </li>
      ))}
    </ul>
  );
}

export default TicketList;
