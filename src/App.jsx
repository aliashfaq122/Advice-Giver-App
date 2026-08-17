import { useState } from 'react'
import './App.css'
import { HeroSec } from './components/heroSec'
import { Card } from './components/card'

function App() {
  const [step, setStep] = useState(1)

  return (
    <>
      {/* Navbar */}
      <div className="navbar flex bg-white h-15">

        <p className="text-violet-800 text-2xl font-semibold">
          Advice App
        </p>

        <ul className="flex justify-center">
          <li onClick={()=> {setStep(1)}}
            className={`border-2 px-4 py-2 ${
              step === 1
                ? "bg-black text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            1
          </li>

          <li onClick={()=> {setStep(2)}}
            className={`border-2 px-4 py-2 ${
              step === 2
                ? "bg-black text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            2
          </li>

          <li onClick={()=> {setStep(3)}}
            className={`border-2 px-4 py-2 ${
              step === 3
                ? "bg-black text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            3
          </li>
        </ul>

      </div>

      {/* Hero */}
      <div className="heroSec">
        <HeroSec />
      </div>

      {/* Card */}
      <div className="cardSec">
        <Card
          step={step}
          setStep={setStep}
        />
      </div>
    </>
  )
}

export default App