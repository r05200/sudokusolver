import {useEffect, useState} from 'react'
import axios from 'axios'
import '../styling/index.css'

function Grid({sideL=3}) {
  const [windowHeight, setWindowHeight] = useState(window.innerHeight)
  const [grid, setGrid] = useState(Array(sideL**4).fill(''))
  const [solvedGrid, setSolvedGrid] = useState(Array(sideL**4).fill(''))
  const [newNums, setNewNums] = useState([])
  const [error, setError] = useState()
  const [loading, setLoading] = useState(false)
  const [toggled, setToggled] = useState(false)
  const [cache, setCache] = useState({})
  const gridL = sideL * sideL
  const tableSize = windowHeight * 0.78 * 0.92
  const cellSize = tableSize / gridL
  const maxLengthBox = gridL.toString().length

  const handleGridChange = ((target, id) => {
    const gridIndex = id[0] * gridL + id[1]
    let value = target.value.replace(/[^0-9]/g, '').replace(/^0+/, '');
    if(Number(target.value) > gridL){
      value = value.slice(0, -1)
    }
    target.value = value

    setGrid(prev => [
      ...prev.slice(0, gridIndex),
      target.value,
      ...prev.slice(gridIndex + 1)
    ])
  })

  const clearGrid = (() => {
    setGrid(Array(gridL**2).fill(''))
    setSolvedGrid(Array(gridL**2).fill(''))
  })

  const getSolvedGrid = (async () => {
    let ok = false
    if(!toggled && !loading){
      setError()
      if (grid in cache){
        ok = true
        setSolvedGrid(cache[grid])
      }
      else{
        try{
          setLoading(true)
          
          const res = await axios.post('http://0.0.0.0:8080/solve_sudoku', { 
              board: grid,
              side_l: gridL
            
          })
          console.log(res)
          setLoading(false)
          if(!Array.isArray(res.data)){
            setError(res.data)
            setSolvedGrid(grid)
            setNewNums([])
          }
          else{
            ok = true
            setSolvedGrid(res.data)
            setCache(prev => ({...prev, [grid]: res.data}))
            setNewNums(
              res.data.map(
                (input, index) => {if(grid[index] != input){
                const newNumIdx = res.data.indexOf(input, index)
                const rowIdx = newNumIdx % gridL
                const rowNum = (newNumIdx - (newNumIdx % gridL)) / gridL
                console.log(`${rowNum}-${rowIdx}`)
                return `${rowNum}-${rowIdx}`
            }}).filter(x => x !== undefined))
          }
        }
        catch(error){
          setLoading(false)
          setError("Something went wrong")
        }
      }
      setToggled(ok)
  }})
  console.log("newNums")
  console.log(newNums)

  // useEffect(() => {
  //   if(error){
  //     console.log("fired")
  //     setToggled(false)
  //   }
  //   else{
  //     setToggled(true)
  //   }
  // }, [error])

  return (
    <div className="bg-slate-50 rounded-2xl shadow-xl p-6 flex flex-col justify-center items-center">
      <div style={{ width: cellSize * gridL, height: cellSize*gridL}} className="flex flex-col">
          <table>
            <tbody>
              {
                Array.from({length: gridL},(_,index) => <tr key={index}>
                  {
                  Array.from({length: gridL},(_,idx) => {
                    const boxRightBorder = (idx + 1) % sideL === 0 && idx !== gridL - 1
                    const boxBottomBorder = (index + 1) % sideL === 0 && index !== gridL - 1
                    return (
                  <td key={idx} id={`${index}-${idx}`}
                    style={{
                      width: cellSize,
                      height: cellSize,
                      ...(boxRightBorder && { borderRightWidth: '4px', borderRightColor: '#000000' }),
                      ...(boxBottomBorder && { borderBottomWidth: '4px', borderBottomColor: '#000000' })
                    }}
                    className="border-2 border-gray-300">
                    <div className='flex'>
                      <input type='text' inputMode='numeric' maxLength={maxLengthBox}
                      className={`w-full h-full text-center focus:outline-none focus:ring-0
                        ${newNums.includes(`${index}-${idx}`) && toggled && !loading ? "text-green-300" : ""}
                        ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                      style={{ fontSize: cellSize * 0.6}}
                      onChange={(e) => handleGridChange(e.target, [index, idx])}
                      value={toggled && !loading ? solvedGrid[index*gridL+idx] : grid[index*gridL+idx]}
                      disabled={loading || toggled ? true : false}
                      />

                    </div>
                  </td>)
                  })
                  }
              </tr>)
              }
              
            </tbody>
          </table>
          {error && <span className="p-2 flex justify-center items-center text-2xl text-red-500">{error}</span>}
      </div>
      <div className={`w-[60%] justify-center h-fill flex space-x-16 ${error ? "pt-12" : "pt-10"}`}>
        <button className='flex-1 bg-green-300 h-12 p-2 text-center rounded-full  disabled:bg-green-200 disabled:text-gray-400 disabled:cursor-not-allowed'
                onClick={() => {

                  if(!loading){
                    getSolvedGrid(setGrid, sideL, grid)
                  }

                }
              }
                disabled={loading}
                >
                {toggled ? "Hide" : "Generate"}
                </button>
        <button
          className='flex-1 bg-blue-300 h-12 p-2 text-center rounded-full disabled:bg-blue-200 disabled:text-gray-400 disabled:cursor-not-allowed'
          onClick={clearGrid}
          disabled={loading}
        >Clear</button>
      </div>
    </div>
  )
}

export default Grid