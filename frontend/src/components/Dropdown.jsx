import React from 'react'

function Dropdown({maxBoxLength, onChangeFunction, currentBoxLength}) {
    console.log(currentBoxLength)
    
    const generateLengthArray = ((maxBoxLen) => {
        let lengthArray = []
        for(let i=2; i <= maxBoxLen; i++){
            lengthArray.push(i)
        }
        return lengthArray
    })
    

  return (
    <select className="h-10 p-1 text-xl border-2 border-gray-200" onChange={((e) => onChangeFunction(e.target.value))} value={currentBoxLength}>
        {generateLengthArray(maxBoxLength).map((length) => {
            console.log(typeof Math.sqrt(length))
            return <option key={length} value={length}>{length**2}x{length**2}</option>
            
        })}
    </select>
  )
}

export default Dropdown