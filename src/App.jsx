import React from "react";
import { eventos } from "./components/data/eventos";
import EventoCard from "./components/EventoCard";

function App() {
  return (
    <div>
      <h1>Agenda Cultural</h1>
      <div>
        {eventos.map((evento) => (
          <EventoCard key={evento.id} {...evento} />
        ))}
      </div>
    </div>
  );
}

export default App;