
import { Link } from "react-router-dom"
import Logo from "../assets/logo_movies.jpg"
const Navbar = () => {
  return (
    <nav className="flex items-center justify-start space-x-6 pl-2 py-2 p-4 gap-2 bg-gray-800 text-white">
      <img
        className="h-12 w-12 rounded-full object-cover"
        src={Logo}
        alt="Movies logo"
      />

      <Link to="/" className="hover:text-blue-500 font-bold text-xl">
        Movies
      </Link>
      <Link to="/watchlist" className="hover:text-blue-500 font-bold text-xl">
        Watchlist
      </Link>
    </nav>
  )
}

export default Navbar