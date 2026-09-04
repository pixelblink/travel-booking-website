import { Route, Routes, useMatch } from "react-router-dom";
import Navbar from "./component/navbar";
import Footer from "./component/footer";
import Login from "./pages/login";
import Home from "./pages/home";
import Booking from "./pages/booking";
import Details from "./pages/details";
import Invoice from "./pages/invoice";
import SignUp from "./pages/signup";
// import Form from "./database/signup";
import Confirmation from "./pages/confirmation";





export default function App(){
  let invoicePage=useMatch("/invoice");

  return(
  <>
  <Navbar />
  <Routes>
    <Route index element={<Home />} />
    <Route path="/booking" element={<Booking />} />
    <Route path="/details/:id" element={<Details />} />
    <Route path="/invoice" element={<Invoice />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<SignUp />} />
    <Route path="/confirmation" element={<Confirmation />} />



  </Routes>
  {!invoicePage && <Footer />}
  </>
  )
}
