import { useEffect, useState } from "react";
import axios from "axios";
import DestinationCard from "../component/destination";

export default function Booking() {
    const [destinations, setDestinations] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8002/destination")
            .then((response) => setDestinations(response.data))
            .catch((error) => console.log(error));
    }, []);

    return (
        <main className="min-h-[90vh] bg-cornsilk-500 px-5 py-14 text-black-forest-500 sm:px-8 sm:py-20 lg:px-16 xl:px-25">
            <section>
                <div className="mb-10 text-center sm:mb-14">
                    <p className="text-sm font-semibold tracking-widest text-olive-leaf-500">PLAN YOUR JOURNEY</p>
                    <h1 className="mt-3 text-3xl font-bold sm:text-5xl">Choose Your Destination</h1>
                    <p className="mx-auto mt-5 max-w-xl text-base text-olive-leaf-400 sm:text-lg">Explore our destinations and find the perfect place for your next adventure.</p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {destinations.map((destination) => (
                        <DestinationCard key={destination.id} destination={destination} />
                    ))}
                </div>
            </section>
        </main>
    );
}
