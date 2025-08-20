import { NavLink } from "react-router-dom"

function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 w-full z-50
                 flex items-center justify-between
                 px-10 py-4
                 bg-gradient-to-r from-white/90 to-gray-100/90
                 backdrop-blur-md border-b border-gray-200/30 shadow-lg"
    >
      {/* Logo */}
      <NavLink
        to="/"
        className="text-2xl font-extrabold text-gray-800 flex items-center gap-2 hover:scale-105 transition"
      >
        💱 CON-Currency
      </NavLink>

      {/* Links */}
      <div className="flex items-center gap-24">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `px-2 py-1 rounded-md transition
             ${
               isActive ? "text-gray-800 font-bold border-b-2 border-indigo-600" : "text-gray-600 hover:text-indigo-600"
             }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `px-2 py-1 rounded-md transition
             ${
               isActive ? "text-gray-800 font-bold border-b-2 border-indigo-600" : "text-gray-600 hover:text-indigo-600"
             }`
          }
        >
          About
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
