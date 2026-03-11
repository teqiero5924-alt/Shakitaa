import './App.css';
import Testimonio from './componentes/testimonio';

function App() {
  return (
    <div className="App">
      <div className='contenedor-principal'>
        <h1>LA PELEA DE LUFY VS KAIDO</h1>
        <div className='contenedor-testimonios'>
          <div className='columna-izquierda'>
            <Testimonio
              key={2}
              nombre='Luffy'
              personaje='capitan de los muwigaras'
              imagen='/imagenes/luffy2.jpg'
              capitan='de los sombreros de paja'
              testimonio='desperto la fruta del diablo gear 5 y domino el haki del conquistador avanzado'
            />
            <Testimonio
              key={3}
              nombre='Luffy y sus nakamas'
              imagen='/imagenes/mujiwara.jpg'
              capitan='antes de salir de la isla de jimbe'
              testimonio='reunion de los mujiwaras'
            />
          </div>
          <div className='columna-derecha'>
            <Testimonio
              key={1}
              nombre='Luffy capitan de los muwigaras'
              personaje='y su compañia peleara contra kaido'
              imagen='/imagenes/luffy.jpg'
              capitan='es un capitan de los muwigaras'
              testimonio='La pelea de Luffy contra Kaido en el arco de Wano es uno de los enfrentamientos más largos y cruciales de One Piece, marcando la evolución de Luffy a nivel Yonko. Tras varias derrotas, Luffy logra vencer a Kaido en la azotea de Onigashima tras despertar su Fruta del Diablo Gear 5y dominar el Haki del Conquistador avanzado.'
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
