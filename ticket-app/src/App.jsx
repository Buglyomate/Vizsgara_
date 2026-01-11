import { BrowserRouter, Routes, Route } from "react-router-dom";
import TicketForm from "./pages/TicketForm";
import ClerkSelect from "./pages/ClerkSelect";
import ClerkPanel from "./pages/ClerkPanel";
import { useState } from "react";
import Login from "./login";
import TicketList from "./TicketList";
import { setAuthToken } from "./api";
import Display from "./pages/Display";

const token = "de0719ff7eacd9e59940e669deb6ba737beb0c89";
setAuthToken(token);

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TicketForm />} />
        <Route path="/clerk" element={<ClerkSelect />} />
        <Route path="/clerk/:service" element={<ClerkPanel />} />
        <Route path="/tickets" element={<TicketList />} />

        <Route path="/clerk" element={<ClerkPanel />} />
        <Route path="/display" element={<Display />} />
      </Routes>
    </BrowserRouter>
  );
}






export default App;
