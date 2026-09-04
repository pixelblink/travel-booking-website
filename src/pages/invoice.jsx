import { useBooking } from "../backendProcesses/bookingContext"
import { useAuth } from "../backendProcesses/authContext"
import { useNavigate } from "react-router-dom"

export default function Invoice(){

let {booking}=useBooking()
let {user}=useAuth()
let navigate=useNavigate()

function downloadInvoice(){
    window.print()
}

if(!booking){
    return(
        <main className="flex min-h-[90vh] items-center justify-center bg-cornsilk-500 px-5 text-center">
            <div>
                <h1 className="text-2xl font-semibold text-black-forest-500">No invoice found</h1>
                <button onClick={()=>navigate("/booking")} className="mt-5 rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500">
                    Go to Booking
                </button>
            </div>
        </main>
    )
}

return(
    <>
        <main className="min-h-[90vh] bg-cornsilk-500 px-5 py-14 text-black-forest-500 sm:px-8 sm:py-20">

            <section className="mx-auto max-w-3xl rounded-2xl bg-cornsilk-600 p-6 shadow-lg sm:p-10 print:max-w-none print:rounded-none print:p-0 print:shadow-none">

                <div className="flex flex-col gap-4 border-b border-olive-leaf-300 pb-6 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h1 className="text-3xl font-bold">Wanderly</h1>
                        <p className="mt-1 text-olive-leaf-500">Travel Invoice</p>
                    </div>

                    <p className="font-semibold">INVOICE</p>

                </div>

                <div className="mt-8">
                    <p className="text-sm text-olive-leaf-500">CUSTOMER</p>
                    <h2 className="mt-1 text-xl font-semibold">{user?.name}</h2>
                    <p className="break-all text-olive-leaf-500">{user?.email}</p>
                </div>

                <div className="mt-8 border-t border-olive-leaf-300 pt-8">
                    <p className="text-sm text-olive-leaf-500">DESTINATION</p>
                    <h2 className="mt-1 text-2xl font-bold">{booking.name}</h2>
                    <p className="text-olive-leaf-500">{booking.location}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-olive-leaf-300 pt-8">
                    <p className="text-lg font-semibold">Total</p>
                    <p className="text-3xl font-bold">₹{booking.price}</p>
                </div>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row print:hidden">

                    <button onClick={downloadInvoice} className="rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600">
                        Download Invoice
                    </button>

                    <button onClick={()=>navigate("/")} className="rounded-lg border border-olive-leaf-500 px-6 py-3 font-semibold text-olive-leaf-500 transition hover:bg-olive-leaf-500 hover:text-cornsilk-500">
                        Return Home
                    </button>

                </div>

            </section>

        </main>
    </>
)
}
