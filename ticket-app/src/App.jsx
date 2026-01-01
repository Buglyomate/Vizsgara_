import { BrowserRouter, Routes, Route } from "react-router-dom";
import TicketForm from "./pages/TicketForm";
import ClerkSelect from "./pages/ClerkSelect";
import ClerkPanel from "./pages/ClerkPanel";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TicketForm />} />
        <Route path="/clerk" element={<ClerkSelect />} />
        <Route path="/clerk/:service" element={<ClerkPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;