import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import Grid from './Grid'
import Dropdown from './Dropdown'
import axios from 'axios'


function App() {
  const [sideLength, setSideLength] = useState(3)
  // console.log(sideLength)
  

  useEffect(() => {console.log(sideLength)}, [sideLength])
  const changeGridLength = ((boxLength) => {
    console.log(typeof sideLength)
    setSideLength(boxLength)
  })

  


  return (
    <>
      <div className='flex flex-col space-y-2 h-screen'>
        <div className='flex flex-col'>
          <Navbar />
        </div>
        
        <div className="flex flex-1 flex-col justify-top items-center">
          <div className='p-2'>
            <Dropdown maxBoxLength={5} 
            onChangeFunction={changeGridLength} 
            currentBoxLength={sideLength}/>
          </div>
          
            <Grid key={sideLength} sideL={sideLength}/>
          
          
          
        </div>
      </div>
    </>
  )
}

export default App
