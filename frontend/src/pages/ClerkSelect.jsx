import { useNavigate } from "react-router-dom";

const services = [
  { code: "A", name: "Általános ügyintézés" },
  { code: "B", name: "Panaszkezelés" },
  { code: "C", name: "Tájékoztatás" }
];

export default function ClerkSelect() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Ügyintéző – ügykör választás</h1>
      {services.map(s => (
        <button
          key={s.code}
          onClick={() => navigate(`/clerk/${s.code}`)}
        >
          {s.name}
        </button>
      ))}
    </div>
  );
}
