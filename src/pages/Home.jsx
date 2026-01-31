import video from "../assets/room.mp4";

const Home = () => {
  return (
    <div className='container mx-auto min-h-screen'>
     <div className="max-sm:px-5">
       <h3 className='mt-20 text-center text-yellow-500 text-2xl'>Bienvenue à la visite de la chambre de l'hotel de luxe LUMERA</h3> 
       <p className="mt-5 text-center text-slate-500">Vous allez visionner une visite guidée qui de déroule automatiquement. <br /> Vous pouvez utiliser les boutons pause, reprendre et reculer à tout moment. <br /> A la fin de la visite, vous souhaiterions connaître votre avis en répondant au questionnaire.</p> 
       <div className="mt-5 flex items-center justify-center">
        <video width="1000" controls>
        <source src={video} type="video/mp4" />
        </video>
       </div>
     </div> 
    </div>
  )
}

export default Home;
