import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import GenerateGrid from './GenerateGrid'
import Dropdown from './Dropdown'
import NumberInput from './NumberInput'
import axios from 'axios'


function GenerateApp() {
  const [sideLength, setSideLength] = useState(3)
  const [unknownCount, setUnknownCount] = useState(0)
  const gridL = sideLength * sideLength
  const maxUnknown = gridL * gridL
  // console.log(sideLength)


  useEffect(() => {
    if(unknownCount !== '' && unknownCount > maxUnknown){
      setUnknownCount(maxUnknown)
    }
  }, [maxUnknown])
  const changeGridLength = ((boxLength) => {
    setSideLength(boxLength)
  })

  return (
    <>
      <div className='flex flex-col space-y-2 h-screen'>
        <div className='flex flex-col'>
          <Navbar />
        </div>
        
        <div className="flex flex-1 flex-col justify-top items-center">
          <div className='p-2 flex items-center space-x-2'>
            <Dropdown maxBoxLength={5}
            onChangeFunction={changeGridLength}
            currentBoxLength={sideLength}/>
            <NumberInput
              maxValue={maxUnknown}
              currentValue={unknownCount}
              onChangeFunction={setUnknownCount}
              placeholder='Blanks'
            />
          </div>
            <GenerateGrid key={sideLength} sideL={sideLength} unknownCount={unknownCount}/>
          
        </div>
      </div>
    </>
  )
}

export default GenerateApp
