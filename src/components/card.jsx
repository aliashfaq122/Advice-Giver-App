import React from 'react'

export const Card = ({ step, setStep }) => {

  const advices = [
    "Learn HTML",
    "Learn CSS",
    "Learn JavaScript"
  ]

  return (
    <div className="cardBody shadow-2xl border-2 h-100 bg-white">
<p className='text-center font-semibold'>Advice  #{[step - 1]}</p>
      <p className="advices ">
        "{advices[step - 1]}"
      </p>

      <div className="cardBtns">

        <button
          onClick={() => step > 1 ? setStep(step - 1) : setStep(3)}
          className="border-2"
        >
          Previous
        </button>

        <button
          onClick={() => step !== 3 ? setStep(step + 1) : setStep(1)}
          className="border-2"
        >
          Next
        </button>

      </div>

    </div>
  )
}