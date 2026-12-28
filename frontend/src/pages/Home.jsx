import React, { useState, useRef } from 'react';
import axios from 'axios';
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import 'remixicon/fonts/remixicon.css'
import LocationSearchPanel from '../components/LocationSearchPanel';
import VehiclePanel from '../components/VehiclePanel';
import ConfirmRide from '../components/ConfirmRide';
import LookingForDriver from '../components/LookingForDriver';
import WaitingForDriver from '../components/WaitingForDriver';

const Home = () => {
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [panelOpen, setPanelOpen] = useState(false)
  const vehiclePanelRef = useRef(null)
  const confirmRidePanelRef = useRef(null)
  const vehicleFoundRef = useRef(null)
  const panelRef = useRef(null)
  const panelCloseRef = useRef(null)
  const [vehiclePanel, setVehiclePanel] = useState(false)
  const [confirmRidePanel, setConfirmRidePanel] = useState(false)
  const waitingForDriverRef = useRef(null)

  const [vehicleFound, setVehicleFound] = useState(false)
  const [waitingForDriver, setWaitingForDriver] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [activeInput, setActiveInput] = useState(null) // 'pickup' or 'destination'
  const VITE_BASE_URL = import.meta.env.VITE_BASE_URL;
  const token = localStorage.getItem('token'); // adjust if token is stored elsewhere
  const [fare, setFare] = useState({})

  const submitHandler = (e) => {
    e.preventDefault()
  }

  useGSAP(function(){
    if(panelOpen){
      gsap.to(panelRef.current,{
      height: '70%',
      padding: 24
      //opacity: 1
    })
    gsap.to(panelCloseRef.current,{
      opacity: 1
    })
    }else{
      gsap.to(panelRef.current,{
      height: '0%',
      padding: 0
      //opacity: 0
    })
    gsap.to(panelCloseRef.current,{
      opacity: 0
    })
    }
  },[panelOpen]) 

  useGSAP(function(){
    if(vehiclePanel){
      gsap.to(vehiclePanelRef.current,{
      transform: 'translateY(0)'
    })
    }else{
      gsap.to(vehiclePanelRef.current,{
      transform: 'translateY(100%)'
    })
    }
  },[vehiclePanel])

    useGSAP(function(){
    if(confirmRidePanel){
      gsap.to(confirmRidePanelRef.current,{
      transform: 'translateY(0)'
    })
    }else{
      gsap.to(confirmRidePanelRef.current,{
      transform: 'translateY(100%)'
    })
    }
  },[confirmRidePanel])

      useGSAP(function(){
    if(vehicleFound){
      gsap.to(vehicleFoundRef.current,{
      transform: 'translateY(0)'
    })
    }else{
      gsap.to(vehicleFoundRef.current,{
      transform: 'translateY(100%)'
    })
    }
  },[vehicleFound])

  useGSAP(function(){
    if(waitingForDriver){
      gsap.to(waitingForDriverRef.current,{
      transform: 'translateY(0)'
    })
    }else{
      gsap.to(waitingForDriverRef.current,{
      transform: 'translateY(100%)'
    })
    }
  },[waitingForDriver])

  async function findTrip() {
    setVehiclePanel(true)
    setPanelOpen(false)

    const response = await axios.get(`$(import.meta.env.VITE_BASE_URL)/ride/get-fare`,{
      params: {pickup, destination},
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })

    console.log(response.data);

  }


  // Fetch suggestions when pickup changes and panel is open
  React.useEffect(() => {
    if (panelOpen && activeInput === 'pickup' && pickup.length > 2) {
      axios.get(
        `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions?input=${encodeURIComponent(pickup)}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )
        .then(res => setSuggestions(res.data))
        .catch(() => setSuggestions([]))
    }
  }, [pickup, panelOpen, activeInput])

  // Fetch suggestions when destination changes and panel is open
  React.useEffect(() => {
    if (panelOpen && activeInput === 'destination' && destination.length > 2) {
      axios.get(
        `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions?input=${encodeURIComponent(destination)}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )
        .then(res => setSuggestions(res.data))
        .catch(() => setSuggestions([]))
    }
  }, [destination, panelOpen, activeInput])

  // Handler for selecting a suggestion
  const handleSuggestionSelect = (suggestion) => {
    if (activeInput === 'pickup') setPickup(suggestion)
    if (activeInput === 'destination') setDestination(suggestion)
    setPanelOpen(false)
    setSuggestions([])
  }

  return (
    <div  className='h-screen relative overflow-hidden'>
      <img className='w-16 absolute left-5 top-5' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />

    <div className='h-screen w-screen'>
      {/*image for temporary use */}
      <img className= 'h-full w-full object-cover' src="https://miro.medium.com/v2/resize:fit:1100/format:webp/0*gwMx05pqII5hbfmX.gif" alt="" />
    </div>

    <div className=' flex flex-col justify-end h-screen absolute top-0 w-full'>
    <div className='h-[30%] p-6 bg-white relative'>
      <h5 ref={panelCloseRef} onClick={()=>{
        setPanelOpen(false)
      }} className='absolute opacity:0 right-6 top-6 text-2xl'>
        <i className="ri-arrow-down-wide-line"></i>
      </h5>
      <h4 className='text-2xl font-semibold'>Find a Trip</h4>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <div className="line absolute h-16 w-1 left-10 top-[45%] bg-gray-700 rounded-full"></div>
        <input 
        onClick={() =>{
          setPanelOpen(true)
          setActiveInput('pickup')
        }}
        value={pickup}
        onChange={(e) => {
          setPickup(e.target.value)
          setActiveInput('pickup')
          }}    
        className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-5' 
        type="text"
         placeholder='Add a Pick-up location' 
         />

        <input 
         onClick={() =>{
          setPanelOpen(true)
          setActiveInput('destination')
        }}
        value={destination}
        onChange={(e) => {
          setDestination(e.target.value)
          setActiveInput('destination')
          }}
        className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-3' 
        type="text" 
        placeholder='Enter your destination' />
      </form>
      <button 
        onClick={findTrip}
      className="bg-black text-white px-6 py-2 rounded-lg mt-4 w-full font-semibold">
          Find Trip
      </button>
    </div>
    <div ref={panelRef} className=' bg-white h-0'>
      <LocationSearchPanel 
        setPanelOpen={setPanelOpen} 
        setVehiclePanel={setVehiclePanel}
        suggestions={suggestions}
        onSuggestionSelect={handleSuggestionSelect}
      />
    </div>
  </div>
          <div ref={vehiclePanelRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-12'>
          <VehiclePanel fare={fare} setConfirmRidePanel={setConfirmRidePanel} setVehiclePanel={setVehiclePanel} />
          </div>
            <div ref={confirmRidePanelRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 pt-12'>
              <ConfirmRide setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound} /> 
          </div>
           <div ref={vehicleFoundRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 pt-12'>
             <LookingForDriver setVehicleFound={setVehicleFound} />
          </div>
          <div ref={waitingForDriverRef} className='fixed w-full z-10 bottom-0  bg-white px-3 py-6 pt-12'>
             <WaitingForDriver waitingForDriver={waitingForDriver} />
          </div>
    </div>
  )
}

export default Home