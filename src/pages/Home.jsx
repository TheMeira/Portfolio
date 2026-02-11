import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Loader from '../components/Loader'
import CarTrack from '../models/Island'
import Sky from '../models/Sky'
//import GhostCar from '../models/GhostCar'
//import Car from '../models/Car'

const Home = () => {

  const adjustCarTrackForScreenSize = () => {
    let screenScale = null;
    let screenPosition = [0, -6.5, -43]; 

    if (window.innerWidth < 768) {
      screenScale = [0.9, 0.9, 0.9];
    } else {
      screenScale = [1, 1, 1];
    }
    return [screenScale, screenPosition];
  }

  const [carTrackScale, carTrackPosition] = adjustCarTrackForScreenSize();

  return (
    <section className='w-full h-screen relative'>
      <Canvas 
        className="w-full h-screen bg-transparent"

        camera={{ 
            position: [-0.23, 1.70, 8.49], 
            rotation: [-0.20, -0.03, -0.01],
            near: 0.1, 
            far: 1000 
        }} 
      >
        <Suspense fallback={<Loader />}>
          <directionalLight position={[1, 1, 10]} intensity={5} />
          <ambientLight intensity={0.5} />
          <hemisphereLight skyColor="#b1e1ff" groundColor="#000000" intensity={1} />



          <GhostCar/>
          <Sky/>
          <CarTrack 
             position={[0, 0, 0]} 
             scale={carTrackScale} 
             rotation={[0, 0, 0]} 
          />
          <Car/>
        </Suspense>
      </Canvas>
    </section>
  )
}

export default Home