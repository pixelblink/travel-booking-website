import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useBooking } from "../backendProcesses/bookingContext";
import { useAuth } from "../backendProcesses/authContext";

export default function Details() {
    const { id } = useParams();
    const [destination, setDestination] = useState(null);
    const { bookingFun } = useBooking();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:8002/destination/${id}`)
            .then((response) => setDestination(response.data))
            .catch((error) => console.log(error));
    }, [id]);

    function bookNow(){
        bookingFun(destination);

        if(user){
            navigate("/confirmation");
        }
        else{
            navigate("/login");
        }
    }

    if (!destination) {
        return <p className="py-20 text-center text-black-forest-500">Loading...</p>;
    }

    return (
        <main className="bg-cornsilk-500 px-5 py-14 text-black-forest-500 sm:px-8 sm:py-20 lg:px-16 xl:px-25">
            <section className="mx-auto flex max-w-6xl flex-col items-center gap-8 lg:flex-row lg:gap-12">
                <div className="w-full overflow-hidden rounded-2xl shadow-lg lg:w-1/2">
                    <img src={destination.image} alt={destination.name} className="h-72 w-full object-cover sm:h-[400px] lg:h-[500px]" />
                </div>

                <div className="w-full lg:w-1/2">
                    <h1 className="text-4xl font-bold sm:text-5xl">{destination.name}</h1>
                    <p className="mt-3 text-sm font-semibold tracking-widest text-olive-leaf-500">{destination.location}</p>
                    <p className="mt-3 text-base leading-relaxed text-olive-leaf-400 sm:text-lg">{destination.description}</p>
                    <p className="mt-6 text-2xl font-semibold">₹{destination.price}</p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <Link to="/booking" className="rounded-lg border border-olive-leaf-500 px-6 py-3 text-center font-semibold text-olive-leaf-500 transition hover:bg-olive-leaf-500 hover:text-cornsilk-500">Back</Link>
                        <button onClick={bookNow} className="rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600">Book Now</button>
                    </div>
                </div>
            </section>
        </main>
    );
}
