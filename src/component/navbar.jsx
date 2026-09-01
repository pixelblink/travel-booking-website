import { Link } from "react-router-dom";
// import logo from "../assets/logo.svg"
export default function Navbar() {
    return (
        <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-black-forest-400/30 bg-black-forest-500/80 px-10 py-4 text-cornsilk-500 backdrop-blur-md">
<Link to="/">
    <img src="/logo.png" alt="Wanderly" className="h-10 w-auto" />
</Link>
            <ul className="flex list-none gap-10 text-[18px]">
                <li><Link to="/" className="transition hover:text-sunlit-clay-500">Home</Link></li>
                <li><Link to="/booking" className="transition hover:text-sunlit-clay-500">Booking</Link></li>
                <li><Link to="/details" className="transition hover:text-sunlit-clay-500">Details</Link></li>
                <li><Link to="/invoice" className="transition hover:text-sunlit-clay-500">Invoice</Link></li>
            </ul>

            <Link to="/login" className="rounded-full p-2 transition hover:bg-black-forest-400 hover:text-sunlit-clay-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-user-icon lucide-circle-user"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>
            </Link>       

        </nav>
    );
}
