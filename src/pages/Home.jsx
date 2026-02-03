import {Suspense} from 'react'
import { Canvas } from '@react-three/fiber'
import Loader from '../components/Loader'
import CarTrack from '../models/CarTrack'

       {/*} <div className="absolute top-28 left-0 right-0 z-10' flex items-center justify-center">
        PopUp
        </div>*/}

const Home = () => {
  const adjustCarTrackForScreenSize = () => {

    let screenScale = null;
    let screenPosition = [-0.32, -4.32, 9.98]
    let screenRotation = [-0.23, -0.03, -0.01]

    if (window.innerWidth < 768) {
      screenScale =[0.9, 0.9, 0.9];

    } else {
      screenScale =[1, 1, 1];
    }
    return [screenScale, screenPosition, screenRotation];
  }

  const [carTrackScale, carTrackPosition, carTrackRotation] = adjustCarTrackForScreenSize();

  return (
    <section className='w-full h-screen relative'>
        <Canvas 
        className="w-full h-screen bg-transparent"
        camera={{near: 0.1, far: 1000}}
        >
            <Suspense fallback ={<Loader/>}>
            <directionalLight />
            <ambientLight />
            <pointLight />
            <spotLight />
            <hemisphereLight />
            <CarTrack
              position = {carTrackPosition}
              scale = {carTrackScale}
              screenRotation = {carTrackRotation}
            />
            </Suspense>


        </Canvas>
    </section>
  )
}

export default Home