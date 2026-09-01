import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
const [destinations, setDestinations] = useState([]);
useEffect(() => {
    axios.get("http://localhost:8002/destination")
        .then((response) => setDestinations(response.data))
        .catch((error) => console.log(error));
}, []);

return (
    <>
{/* heroText */}
        <section className="flex items-center justify-between bg-cornsilk-500 px-25 py-20 text-black-forest-500">
            <div>
                <p className="text-sm font-semibold tracking-widest text-olive-leaf-500">EXPLORE THE WORLD</p>
                <h1 className="mt-4 text-6xl font-bold leading-tight">Your journey <br /> starts here.</h1>
                <p className="mt-6 max-w-md text-lg text-olive-leaf-400">Discover breathtaking destinations and book your next adventure with ease.</p>
                <Link to="/booking" className="mt-8 inline-block rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600">Explore Destinations</Link>
            </div>
{/* heroIMG */}
            <div>
                <img src="/manali.jpg" className="h-100 w-[1000px] rounded-2xl object-cover shadow-lg" />
            </div>
        </section>
{/* travelSection */}
<section className="bg-black-forest-500 px-25 py-16 text-center text-cornsilk-500">
    <p className="text-sm font-semibold tracking-widest text-sunlit-clay-500">TRAVEL BEYOND THE ORDINARY</p>
    <h2 className="mt-3 text-4xl font-bold">Every journey tells a story.</h2>
    <p className="mx-auto mt-4 max-w-2xl text-black-forest-900">Discover new places, create unforgettable memories, and make every journey worth remembering.</p>

    <div className="mx-auto mt-12 grid max-w-4xl grid-cols-3 gap-10">
        <div>
            <h3 className="text-3xl font-bold text-sunlit-clay-500">10+</h3>
            <p className="mt-2 text-sm">Destinations</p>
        </div>

        <div>
            <h3 className="text-3xl font-bold text-sunlit-clay-500">50+</h3>
            <p className="mt-2 text-sm">Travel Packages</p>
        </div>

        <div>
            <h3 className="text-3xl font-bold text-sunlit-clay-500">1000+</h3>
            <p className="mt-2 text-sm">Happy Travelers</p>
        </div>
    </div>
</section>
{/* cardsSection */}
        <section className="bg-cornsilk-500 px-25 py-20 text-black-forest-500">
            <div className="mb-12 text-center">
                <p className="text-sm font-semibold tracking-widest text-olive-leaf-500">DESTINATIONS</p>
                <h2 className="mt-2 text-4xl font-bold">Popular Destinations</h2>
                <p className="mt-4 text-olive-leaf-400">Explore some of the most beautiful places for your next adventure.</p>
            </div>

            <div className="grid grid-cols-3 gap-8">
                {destinations.map((destination) => (
                    <div key={destination.id} className="group overflow-hidden rounded-2xl bg-cornsilk-600 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                        <div className="overflow-hidden">
                            <img src={destination.image} alt={destination.name} className="h-60 w-full object-cover transition duration-500 group-hover:scale-105" />
                        </div>
                        <div className="p-6">
                            <h3 className="text-2xl font-semibold">{destination.name}</h3>
                            <p className="mt-1 text-olive-leaf-500">{destination.location}</p>
                            <div className="mt-5 flex items-center justify-between">
                                <p className="font-semibold text-black-forest-500">₹{destination.price}</p>
                                <Link to={`/details/${destination.id}`} className="rounded-lg bg-sunlit-clay-500 px-4 py-2 font-medium text-black-forest-500 transition hover:bg-sunlit-clay-600">View Details</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>

{/* whyUsSection */}
        <section className="bg-black-forest-500 px-25 py-20 text-cornsilk-500">
            <div className="mb-12 text-center">
                <p className="text-sm font-semibold tracking-widest text-sunlit-clay-500">WHY US</p>
                <h2 className="mt-2 text-4xl font-bold">Travel Made Simple</h2>
                <p className="mt-4 text-black-forest-900">Everything you need to plan your perfect trip.</p>
            </div>
    <br />
            <div className="grid grid-cols-3 gap-10 text-center">
                <div>
                    <h3 className="text-xl font-semibold">Easy Booking</h3>
                    <p className="mt-3 text-black-forest-900">Find your destination and book your trip with just a few clicks.</p>
                </div>

                <div>
                    <h3 className="text-xl font-semibold">Best Prices</h3>
                    <p className="mt-3 text-black-forest-900">Explore great destinations at prices that fit your budget.</p>
                </div>

                <div>
                    <h3 className="text-xl font-semibold">Trusted Experience</h3>
                    <p className="mt-3 text-black-forest-900">Enjoy a simple and reliable booking experience from start to finish.</p>
                </div>
            </div>
        </section>

{/* footer ke upar wala */}
        <section className="bg-cornsilk-500 px-25 py-20 text-center text-black-forest-500">
            <h2 className="text-4xl font-bold">Ready for your next adventure?</h2>
            <p className="mt-4 text-olive-leaf-400">Explore our destinations and start planning your next trip.</p>
            <Link to="/booking" className="mt-8 inline-block rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600">Book Your Trip</Link>
        </section>

    </>
    );
    
}