import React from "react";
import PropTypes from "prop-types";

function EventoCard({ nombre, lugar, duracion, tipo, descripcion, fechas, esGratuito }) {
  return (
    <div className={`evento-card ${tipo.toLowerCase()}`}>
      <h2>{nombre}</h2>
      <p><strong>Lugar:</strong> {lugar}</p>
      <p><strong>Duración:</strong> {duracion > 0 ? `${duracion} minutos` : "Variable"}</p>
      <p><strong>Tipo:</strong> {tipo}</p>
      <p><strong>Descripción:</strong> {descripcion}</p>
      <p><strong>Fechas:</strong> {fechas.join(", ")}</p>
      <p><strong>Gratuito:</strong> {esGratuito ? "Sí" : "No"}</p>
    </div>
  );
}

EventoCard.propTypes = {
  nombre: PropTypes.string.isRequired,
  lugar: PropTypes.string.isRequired,
  duracion: PropTypes.number.isRequired,
  tipo: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired,
  fechas: PropTypes.arrayOf(PropTypes.string).isRequired,
  esGratuito: PropTypes.bool.isRequired,
};

export default EventoCard;