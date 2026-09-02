import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Details() {
    const { id } = useParams();
    const [destination, setDestination] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8002/destination/${id}`)
            .then((response) => setDestination(response.data))
            .catch((error) => console.log(error));
    }, [id]);

    if (!destination) {
        return <p className="py-20 text-center text-black-forest-500">Loading...</p>;
    }

    return (
        <main className="bg-cornsilk-500 px-25 py-20 text-black-forest-500">
            <section className="mx-auto flex max-w-6xl items-center gap-12">
                <div className="w-1/2 overflow-hidden rounded-2xl shadow-lg">
                    <img src={destination.image} alt={destination.name} className="h-[500px] w-full object-cover" />
                </div>

                <div className="w-1/2">
                    <h1 className=" text-5xl font-bold">{destination.name}</h1>
                    <p className="mt-3 text-sm font-semibold tracking-widest text-olive-leaf-500">{destination.location}</p>
                    <p className="mt-3 text-lg leading-relaxed text-olive-leaf-400">{destination.description}</p>
                    <p className="mt-6 text-2xl font-semibold">₹{destination.price}</p>

                    <div className="mt-8 flex items-center gap-4">
                        <Link to="/booking" className="rounded-lg border border-olive-leaf-500 px-6 py-3 font-semibold text-olive-leaf-500 transition hover:bg-olive-leaf-500 hover:text-cornsilk-500">Back</Link>
<Link to="/login" state={{ from: `/details/${destination.id}` }} className="rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600">Book Now</Link>                    </div>
                </div>
            </section>
        </main>
    );
}