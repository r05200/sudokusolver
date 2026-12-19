import React from 'react'
import { NavLink } from 'react-router'

const navLinkClass = ({ isActive }) =>
  `flex items-center justify-center h-full w-48 text-center text-xl text-white transition duration-150 bg-slate-500 hover:bg-slate-600
  }`

function Navbar() {
  return (
    <nav className="h-[7vh] min-h-14 flex items-stretch justify-between bg-slate-500">
      <h1 className="flex items-center px-8 text-2xl font-semibold text-white tracking-tight">
        <span className="text-nav-button">Sudoku</span> Solver
      </h1>
      <div className="flex h-full mr-12">
        <NavLink to="/" className="h-full">
          {({ isActive }) => (
            <div className={navLinkClass({ isActive })}>
              Solve
            </div>
          )}
        </NavLink>
        <NavLink to="/generate" className="h-full">
          {({ isActive }) => (
            <div className={navLinkClass({ isActive })}>
              Generate
            </div>
          )}
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
