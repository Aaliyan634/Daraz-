import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiSearch, FiShoppingCart } from "react-icons/fi";
import logo from "../assets/images/logo.png";

function Navbar({ onSearch }) {
  const [open, setOpen] = useState(false);

  const activeClass = "text-white font-semibold underline";
  const normalClass = "cursor-pointer hover:underline";

  return (
    <header className="w-full shadow-md">
      <div className="bg-orange-500 text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
                      <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Daraz" className="h-8" />
          </Link>
          <div className="hidden md:flex items-center bg-white rounded w-1/2">
            <input
              type="text"
              placeholder="Search in Daraz"
              onChange={(e) => onSearch(e.target.value)}
              className="w-full px-3 py-2 text-black outline-none"
            />
            <FiSearch className="mx-3 text-orange-500" />
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <NavLink to="/login" className={({ isActive }) => isActive ? activeClass : normalClass}>
              Login
            </NavLink>
            <NavLink to="/signup" className={({ isActive }) => isActive ? activeClass : normalClass}>
              Signup
            </NavLink>
            <FiShoppingCart size={20} />
          </div>
          <div className="md:hidden">
            {open ? (
              <FiX size={26} onClick={() => setOpen(false)} />
            ) : (
              <FiMenu size={26} onClick={() => setOpen(true)} />
            )}
          </div>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white shadow px-4 py-4 space-y-3">

          <input
            type="text"
            placeholder="Search in Daraz"
            onChange={(e) => onSearch(e.target.value)}
            className="w-full border px-3 py-2"
          />

          <NavLink to="/login" onClick={() => setOpen(false)} className="block">
            Login
          </NavLink>

          <NavLink to="/signup" onClick={() => setOpen(false)} className="block">
            Signup
          </NavLink>
        </div>
      )}
    </header>
  );
}

export default Navbar;
