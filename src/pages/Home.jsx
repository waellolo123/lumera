import { useState } from "react";
import video from "../assets/room.mp4";

const Home = () => {

  const videos = [ 
    "https://www.youtube.com/embed/44blwaZHs6g", 
    "https://www.youtube.com/embed/q7MGyxjvLWY", 
    "https://www.youtube.com/embed/jK4DxThBZ0A", 
    "https://www.youtube.com/embed/fxGaDyxxiCQ", 
  ];

  
   const [currentVideo, setCurrentVideo] = useState(videos[0]);

  //  let randomIndex; do { randomIndex = Math.floor(Math.random() * videos.length); } while (videos[randomIndex] === currentVideo); 

const showRandomVideo = () => { 
  let randomIndex; 
  do { randomIndex = Math.floor(Math.random() * videos.length); } 
  while (videos[randomIndex] === currentVideo); 
  setCurrentVideo(videos[randomIndex]); };

  return (
    <div className='container mx-auto min-h-screen'>
     <div className="max-sm:px-5">
       <h3 className='mt-20 text-center text-yellow-500 text-2xl'>Bienvenue à la visite de la chambre de l'hotel de luxe LUMERA</h3> 
       <p className="mt-5 text-center text-slate-500">Vous allez visionner une visite guidée qui de déroule automatiquement. <br /> Vous pouvez utiliser les boutons pause, reprendre et reculer à tout moment. <br /> A la fin de la visite, vous souhaiterions connaître votre avis en répondant au questionnaire.</p> 
       <div className="mt-5 flex flex-col items-center justify-center">
        {/* <video width="1000" controls>
        <source src={video} type="video/mp4" />
        </video> */}
        <iframe width="560" height="315" src={currentVideo.replace("watch?v=", "embed/")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen ></iframe>
        <button className="w-100 mt-10 bg-amber-500 text-white font-semibold p-2 rounded-lg" onClick={showRandomVideo}>Génèrer une Vidéo Aléatoire</button>
       </div>
     </div> 
    </div>
  )
}

export default Home;
