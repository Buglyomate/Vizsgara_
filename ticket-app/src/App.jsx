import { BrowserRouter, Routes, Route } from "react-router-dom";
import TicketForm from "./pages/TicketForm";
import ClerkSelect from "./pages/ClerkSelect";
import ClerkPanel from "./pages/ClerkPanel";
import { useState } from "react";
import Login from "./Login";
import TicketList from "./TicketList";
import { setAuthToken } from "./api";

// Token beállítása
const token = "de0719ff7eacd9e59940e669deb6ba737beb0c89";
setAuthToken(token);

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  // Ha be van jelentkezve, jöhet a routing
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TicketForm />} />
        <Route path="/clerk" element={<ClerkSelect />} />
        <Route path="/clerk/:service" element={<ClerkPanel />} />
        <Route path="/tickets" element={<TicketList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
