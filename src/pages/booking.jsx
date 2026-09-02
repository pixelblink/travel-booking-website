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
        <main className="bg-cornsilk-500 px-25 py-20 text-black-forest-500">
            <section>
                <div className="mb-14 text-center">
                    <p className="text-sm font-semibold tracking-widest text-olive-leaf-500">PLAN YOUR JOURNEY</p>
                    <h1 className="mt-3 text-5xl font-bold">Choose Your Destination</h1>
                    <p className="mx-auto mt-5 max-w-xl text-lg text-olive-leaf-400">Explore our destinations and find the perfect place for your next adventure.</p>
                </div>

                <div className="grid grid-cols-3 gap-8">
                    {destinations.map((destination) => (
                        <DestinationCard key={destination.id} destination={destination} />
                    ))}
                </div>
            </section>
        </main>
    );
}