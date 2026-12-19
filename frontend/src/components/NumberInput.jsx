import { useState } from 'react'

function NumberInput({maxValue, currentValue, onChangeFunction, placeholder}) {

  const handleChange = ((e) => {
    const value = e.target.value
    if(value === ''){
  
      onChangeFunction('')

      return
    }
    const numValue = Number(value)
    if(numValue > maxValue){
      return
    }
    onChangeFunction(numValue)
    console.log(currentValue)
  })

  return (
    <div className='flex items-center space-x-2'>
      <input
        type='number'
        inputMode='numeric'
        min={0}
        max={maxValue}
        value={currentValue}
        onChange={handleChange}
        placeholder={placeholder}
        className='h-10 p-1 w-24 text-md border-2 border-gray-200'
      />
      
    </div>
  )
}

export default NumberInput
