import { useNavigate } from "react-router-dom"
import { useBooking } from "../backendProcesses/bookingContext"
import { useAuth } from "../backendProcesses/authContext"

export default function Confirmation(){

let {booking}=useBooking()
let {user}=useAuth()
let navigate=useNavigate()

function agree(){
    navigate("/invoice")
}

function disagree(){
    navigate("/details/"+booking.id)
}

if(!booking){
    return(
        <main className="flex min-h-[90vh] items-center justify-center bg-cornsilk-500 px-5 text-center">
            <div>
                <h1 className="text-2xl font-semibold text-black-forest-500">No booking found</h1>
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

            <section className="mx-auto max-w-5xl">

                <h1 className="text-center text-3xl font-bold sm:text-4xl">Confirm Your Booking</h1>

                <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl bg-cornsilk-600 p-5 shadow-lg sm:p-8 lg:grid-cols-2 lg:gap-10">

                    <div>
                        <img src={booking.image} alt={booking.name} className="h-64 w-full rounded-xl object-cover sm:h-80 lg:h-96"/>
                    </div>

                    <div>

                        <p className="text-sm font-semibold tracking-widest text-olive-leaf-500">DESTINATION</p>
                        <h2 className="mt-2 text-3xl font-bold">{booking.name}</h2>
                        <p className="mt-2 text-olive-leaf-500">{booking.location}</p>

                        <p className="mt-8 text-sm font-semibold tracking-widest text-olive-leaf-500">CUSTOMER</p>
                        <p className="mt-2 text-lg">{user?.name}</p>
                        <p className="break-all text-olive-leaf-500">{user?.email}</p>

                        <p className="mt-8 text-sm font-semibold tracking-widest text-olive-leaf-500">PRICE</p>
                        <p className="mt-2 text-2xl font-bold">₹{booking.price}</p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                            <button onClick={agree} className="rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600">
                                Agree
                            </button>

                            <button onClick={disagree} className="rounded-lg border border-olive-leaf-500 px-6 py-3 font-semibold text-olive-leaf-500 transition hover:bg-olive-leaf-500 hover:text-cornsilk-500">
                                Disagree
                            </button>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    </>
)
}
