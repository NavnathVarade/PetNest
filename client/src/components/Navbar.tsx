import React, { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { RiMenu2Fill, RiCloseFill } from "react-icons/ri"
import { Loader2 } from "lucide-react"
import { MdPets } from "react-icons/md"

import logo from "@/assets/logo.png"
import logout from "@/utils/logout"
import { unsetUser } from "@/redux/slices/userSlice"
import type { RootState } from "@/redux/types";

function Navbar() {
  const [toggleMenu, setToggleMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const user = useSelector((state: RootState) => state.user)

  const handleLogout = async () => {
    if (await logout()) {
      dispatch(unsetUser())
    }
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navLinks = [
    { label: "Adopt a pet", path: "/explore" },
    { label: "Rehome", path: "/upload" },
    { label: "Chat with AI", path: "/chatwithai" },
    ...(user.isAuth ? [{ label: "Profile", path: "/profile" }] : []),
  ]

  const handleAuthClick = () => {
    if (user.isLoading) return
    user.isAuth ? handleLogout() : navigate("/login")
  }

  return (
    <header
      className={`fixed top-0 z-50 flex h-16 w-full items-center justify-between px-20 transition duration-300 max-[800px]:px-6 ${
        toggleMenu || isScrolled
          ? "bg-white/90"
          : "bg-white/90 max-[800px]:bg-transparent"
      }`}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="Petnest Logo" className="h-8 w-auto" />
        <h1 className="text-2xl font-light text-green-900">PetNest</h1>
      </Link>

      {/* Mobile Menu Toggle */}
      <div
        className="relative z-50 hidden cursor-pointer text-3xl text-green-900 max-[800px]:block"
        onClick={() => setToggleMenu((prev) => !prev)}
      >
        {toggleMenu ? <RiCloseFill /> : <RiMenu2Fill />}
      </div>

      {/* Nav Links */}
      <ul
        className={`flex items-center gap-6 text-base transition-transform duration-300 max-[800px]:fixed max-[800px]:top-0 max-[800px]:right-0 max-[800px]:h-screen max-[800px]:w-[90%] max-[800px]:max-w-[400px] max-[800px]:flex-col max-[800px]:bg-white max-[800px]:p-10 max-[800px]:shadow-[rgba(0,0,0,0.4)_-3px_0px_7px] max-[800px]:backdrop-blur ${
          toggleMenu
            ? "max-[800px]:translate-x-0 max-[800px]:opacity-100"
            : "max-[800px]:translate-x-full max-[800px]:opacity-0"
        }`}
      >
        {navLinks.map(({ label, path }) => (
          <li key={label} className="my-0 max-[800px]:my-5">
            <Link
              to={path}
              className="text-sm text-green-900 max-[800px]:text-xl max-[800px]:text-black"
            >
              {label}
            </Link>
          </li>
        ))}

        {/* Auth Button */}
        <li className="my-0 max-[800px]:my-5">
          <button
            onClick={handleAuthClick}
            className="flex h-8 w-18 items-center justify-center rounded border-none bg-green-900 px-5 text-sm text-white outline-none transition max-[800px]:w-auto max-[800px]:text-xl max-[800px]:text-black"
          >
            {user.isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : user.isAuth ? (
              "Logout"
            ) : (
              "Login"
            )}
          </button>
        </li>
      </ul>
    </header>
  )
}

export default Navbar
