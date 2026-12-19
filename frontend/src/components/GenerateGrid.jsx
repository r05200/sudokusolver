import {useState} from 'react'
import axios from 'axios'
import '../styling/index.css'

// returns the indices of every filled cell that repeats a value in its row, column or box
function findConflicts(cells, sideL) {
  const boxSize = Number(sideL)
  const gridL = boxSize * boxSize
  const firstSeen = new Map()
  const conflicts = new Set()
  cells.forEach((value, index) => {
    if (!value) return
    const row = Math.floor(index / gridL)
    const col = index % gridL
    const box = Math.floor(row / boxSize) * boxSize + Math.floor(col / boxSize)
    for (const key of [`r${row}-${value}`, `c${col}-${value}`, `b${box}-${value}`]) {
      if (firstSeen.has(key)) {
        conflicts.add(index)
        conflicts.add(firstSeen.get(key))
      } else {
        firstSeen.set(key, index)
      }
    }
  })
  return conflicts
}

function GenerateGrid({sideL=3, unknownCount=0}) {
  const [windowHeight, setWindowHeight] = useState(window.innerHeight)
  const [puzzle, setPuzzle] = useState(Array(sideL**4).fill(''))
  const [grid, setGrid] = useState(Array(sideL**4).fill(''))
  const [solvedGrid, setSolvedGrid] = useState(Array(sideL**4).fill(''))
  const [newNums, setNewNums] = useState([])
  const [checkedGrid, setCheckedGrid] = useState(Array(sideL**4).fill(null))
  const [clearChecked, setClearChecked] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [editable, setEditable] = useState(false)
  const [error, setError] = useState()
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
    setGrid([...puzzle])
    setCheckedGrid(Array(gridL**2).fill(null))
    setShowSolution(false)
  })

  const generateSudoku = (async () => {
    try{
      setError()
      setLoading(true)
      setEditable(false)
      setShowSolution(false)
      const generateRes = await axios.get('http://0.0.0.0:8080/generate_sudoku', {
        params: {
          side_l: gridL,
          unknown: unknownCount
        }
      })
      const board = generateRes.data["board"]
      console.log(board)
      const solved = generateRes.data["solved"]
      setPuzzle(board)
      setGrid(board)
      setSolvedGrid(solved)
      setNewNums(
        board
          .map((value, index) => value === '' ? `${(index - index % gridL) / gridL}-${index % gridL}` : undefined)
          .filter(x => x !== undefined)
      )
      setCheckedGrid(Array(gridL**2).fill(null))
      setLoading(false)
      setEditable(true)
    }
    catch(error){
      setLoading(false)
      setError("Something went wrong")
    }
  })

  const checkGrid = (() => {
    setCheckedGrid([...grid])
    setClearChecked(false)
  })

  const revealGrid = (() => {
    setShowSolution(prev => !prev)
    setClearChecked(true)
  })

  // the check is graded by sudoku rules (no repeats in a row, column or box) on the grid as it was when Check was pressed,
  // so any valid answer counts, not just the stored solution
  const conflicts = findConflicts(checkedGrid, sideL)
  const checkMatchesGrid = checkedGrid.every((value, index) => value === grid[index])
  const isSolved = !showSolution && !clearChecked && checkMatchesGrid
    && checkedGrid.every(value => value) && conflicts.size === 0

  const getCellStatus = ((cellIndex) => {
    const isEditableCell = puzzle[cellIndex] === ''
    const isPending = checkedGrid[cellIndex] === null || checkedGrid[cellIndex] !== grid[cellIndex] || grid[cellIndex] === ''
    const hasConflict = conflicts.has(cellIndex)
    return {
      isEditableCell,
      isCorrect: !hasConflict,
      // red for a conflict; green only once the whole board is solved
      showCheckColor: !showSolution && isEditableCell && !isPending && !clearChecked && (hasConflict || isSolved)
    }
  })

  return (
    <div className="bg-slate-50 rounded-2xl shadow-xl p-6 flex flex-col justify-center items-center">
      <div style={{ width: cellSize * gridL, height: cellSize*gridL}} className="flex flex-col">
          <table>
            <tbody>
              {
                Array.from({length: gridL},(_,index) => <tr key={index}>
                  {
                  Array.from({length: gridL},(_,idx) => {
                    const cellIndex = index * gridL + idx
                    const { isEditableCell, isCorrect, showCheckColor } = getCellStatus(cellIndex)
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
                      className={`border-2 border-gray-300 ${showCheckColor ? (isCorrect ? "bg-green-200" : "bg-red-200") : ""}`}>
                      <div className='flex'>
                        <input type='text' inputMode='numeric' maxLength={maxLengthBox}
                        className={`w-full h-full bg-transparent text-center focus:outline-none focus:ring-0
                          ${newNums.includes(`${index}-${idx}`) && showSolution && !loading ? "text-green-300" : ""}
                          ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                        style={{ fontSize: cellSize * 0.6}}
                        onChange={(e) => handleGridChange(e.target, [index, idx])}
                        value={showSolution && !loading ? solvedGrid[cellIndex] : grid[cellIndex]}
                        disabled={loading || showSolution || !editable || !isEditableCell}
                        />
                      </div>
                    </td>)
                  })
                  }
              </tr>)
              }

            </tbody>
          </table>
      </div>
      {error && <span className="p-2 flex justify-center items-center text-2xl text-red-500">{error}</span>}
      {isSolved && <span className="p-2 flex justify-center items-center text-2xl text-green-600">Solved!</span>}
      <div className={`w-[70%] mx-auto justify-center h-fill flex space-x-6 ${error || isSolved ? "pt-2": "pt-10"}`}>
        <button className='flex-1 bg-green-300 h-14 p-2 text-center rounded-full disabled:bg-green-200 disabled:text-gray-400 disabled:cursor-not-allowed'
                onClick={generateSudoku}
                disabled={loading}
                >
                Generate
                </button>
        <button
          className='flex-1 bg-yellow-300 h-14 p-2 text-center rounded-full disabled:bg-yellow-200 disabled:text-gray-400 disabled:cursor-not-allowed'
          onClick={checkGrid}
          disabled={loading || !editable}
        >Check</button>
        <button
          className='flex-1 bg-blue-300 h-14 p-2 text-center rounded-full disabled:bg-blue-200 disabled:text-gray-400 disabled:cursor-not-allowed'
          onClick={clearGrid}
          disabled={loading || !editable}
        >Clear</button>
        <button
          className='flex-1 bg-purple-300 h-14 p-2 text-center rounded-full disabled:bg-purple-200 disabled:text-gray-400 disabled:cursor-not-allowed'
          onClick={revealGrid}
          disabled={loading || !editable}
        >{showSolution ? "Hide" : "Reveal"}</button>
      </div>
    </div>
  )
}

export default GenerateGrid
