import React from 'react';
import'../hojas-de-estilo/Testimonio.css';

function Testimonio(props) {
  return (
  <div className='contenedor-Testimonio'>
    <img 
      className='imagen-Testimonio'
      src={props.imagen}
      alt='foto de luffy'/>
    <div className='contenido-texto-testimonio'>
      <p className='subtitulo'>{props.nombre} {props.personaje}</p>
      <p className='capitan-Testimonio'>{props.capitan}</p>
      <p className='descripcion'>{props.testimonio}</p>
   </div>
  </div>
  );
}

export default Testimonio;