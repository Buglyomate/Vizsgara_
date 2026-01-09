import { useEffect, useState } from "react";
import api from "./api";

function TicketList() {
  const [tickets, setTickets] = useState([]);

  const load = async () => {
    const res = await api.get("tickets/");
    setTickets(res.data);
  };

  const del = async (id) => {
    await api.delete(`tickets/${id}/`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <ul>
      {tickets.map(t => (
        <li key={t.id}>
          {t.service_display} – {t.number}
          <button onClick={() => del(t.id)}>Törlés</button>
        </li>
      ))}
    </ul>
  );
}

export default TicketList;
