import { useState, useRef, useEffect } from 'react';
import './App.css'

function App() {
  
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);

  const musica =[
    {
      title:"Depresion Sonora - Como todo el mundo",
      src:"src/assets/music/Depresion sonora - Como todo el mundo.mpeg",
      youtube: "https://youtu.be/pHD8ec0rsH0?si=KsJszeWVABYXr-rA"
    },
    {
      title:"Depresion Sonora - Voy a explotar",
      src:"src/assets/music/Depresion sonora - Voy a Explotar.mp3",
      youtube:"https://youtu.be/ZkGov4pazKY?si=jH8ahYI9zb0usLFA"
    },
    {
      title:"She Wants Revenge - Sister",
      src:"src/assets/music/She Wants Revenge - Sister.mp3",
      youtube:"https://youtu.be/mGXCwu8ssGI?si=U43b8EvmHBVoX-sl"
    },
    {
      title:"She Wants Revenge - CD1 TRACK 3",
      src:"src/assets/music/She Wants Revenge CD 1 TRACK 3.mp3",
      youtube:"https://youtu.be/gTcamSjDOl4?si=6GDm-3KDzpaTMso8"
    },
    {
      title:"Cuarteto de nos - Primavera",
      src:"src/assets/music/Cuarteto de nos - Primavera.mp3",
      youtube:"https://youtu.be/vf9S-sCbwQs?si=g0FILusRaSUJcDDD"
    }
  ];

  // Función para alternar entre reproducir/pausar
  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  //siguiente cancion
  const nextsong = () =>{
    setCurrentSongIndex((prev) => (prev + 1) % musica.length);
    setIsPlaying(false);
  };

  //cancion anterior
  const prevsong = () => {
    setCurrentSongIndex((prev) => (prev - 1) % musica.length);
    setIsPlaying(false);
  }

  useEffect (() =>{
    const audio = audioRef.current;
    audio.load();
    if(isPlaying){
      audio.play();
    }
  },[currentSongIndex]);

  // Actualiza el progreso
  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    const progressValue = (audio.currentTime / audio.duration) * 100;
    setProgress(progressValue);
    setCurrentTime(audio.currentTime);
  };

  //duracion
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  // Control de la barra
  const handleSeek = (e) => {
    const audio = audioRef.current;
    const newTime = (e.target.value / 100) * audio.duration;
    audio.currentTime = newTime;
  };

  //siguiente cancion automaticamente
  const handleEnded = () =>{
    nextsong();
  }


  return (
  <div className='body'>
    <h1 className='Titulo'> All 4 Music </h1>
    <div className='Info'>
      <h3 className='Texto-Informativo'> Toda la musica que necesitas al alcanze de un solo click </h3>

      <div className='Musica'>
        <h3 className='Nombre-Cancion'>{musica[currentSongIndex].title}</h3>
        
        <audio
        ref={audioRef}
        src={musica[currentSongIndex].src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        />

        <div className="controles">
          <button className='anterior-cancion' onClick={prevsong}> 
            <img src="https://cdn-icons-png.flaticon.com/512/318/318476.png" alt=""/> 
          </button>

          <button className="play-btn" onClick={togglePlay}>
            {isPlaying ? 
            <img src='https://cdn-icons-png.flaticon.com/512/9073/9073187.png'></img>
            : 
            <img src='https://cdn-icons-png.flaticon.com/512/5006/5006237.png'></img>}
          </button> 
          <button className='siguiente-cancion' onClick={nextsong}> 
            <img src="https://cdn-icons-png.flaticon.com/512/318/318476.png" alt=""/> 
          </button>

        </div>

      <div className="progress-container">
        <input
          type="range"
          value={progress}
          onChange={handleSeek}
          className="progress-bar"
        />
          <div className="time-info">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        
        <div className='Enlaces'> 
              <div className='Descargar'>
                    <a
                      href={musica[currentSongIndex].src}
                      download={musica[currentSongIndex].title + ".mp3"}
                      className='Descarga-boton'
                    >
                      <img src='https://cdn-icons-png.flaticon.com/512/724/724933.png' alt=''></img>
                    </a>
              </div>
              <div className='youtube'>
                <a
                      href={musica[currentSongIndex].youtube}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='youtube-boton'
                    >
                      <img src='https://cdn-icons-png.flaticon.com/512/1383/1383260.png' alt=''></img>
                    </a>
              </div>
        </div>

      </div>
    </div>
  </div>
  );
}

function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default App;