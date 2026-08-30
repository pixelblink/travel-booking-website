import { Link } from "react-router-dom";

export default function Navbar(){
    return(
        <>
        <nav className="flex justify-center " style={{display:"flex", justifyContent:"space-evenly",alignItems:""}}>
            <h1>LOGO</h1>
            <ul style={{display:"flex", gap:"30px", listStyle:"none"}}>
                <li><Link to={"/"}>Home</Link> </li>
                <li><Link to={"/booking"}>booking</Link></li>
                <li><Link to={"/details"}>details</Link></li>
                <li><Link to={"/invoice"}>invoice</Link></li>
                <li><Link to={"/login"}>Login</Link></li>
            </ul>
        </nav>
        </>
    )
}