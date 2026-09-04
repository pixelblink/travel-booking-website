import { Link } from "react-router-dom"
import { useAuth } from "../backendProcesses/authContext"
import userIcon from "../assets/user.svg"

export default function Navbar() {
    let {user}=useAuth()

    return (
        <nav className="fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 items-center justify-between rounded-2xl bg-black-forest-500/80 px-4 py-3 text-cornsilk-500 shadow-lg backdrop-blur-md sm:top-5 sm:w-[calc(100%-3rem)] sm:px-6">
            <Link to="/"><img src="/logo.png" alt="Wanderly" className="h-8 w-auto sm:h-9" /></Link>

            <div className="flex items-center gap-3 sm:gap-5">
                <Link to="/" className="text-sm transition hover:text-sunlit-clay-500 sm:text-base">Home</Link>
                <Link to="/booking" className="rounded-xl bg-sunlit-clay-500 px-4 py-2 text-sm font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600 sm:px-5 sm:text-base">Booking</Link>

                {user && <p className="hidden text-sm sm:block">{user.name}</p>}

                <Link to="/login" className="rounded-xl p-2 transition hover:bg-black-forest-400 hover:text-sunlit-clay-500">
                    <img src={userIcon} alt="Login" className="h-6 w-6 invert" />
                </Link>
            </div>
        </nav>
    )
}