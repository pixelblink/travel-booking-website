import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import DestinationCard from "../component/destination";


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
{/* heroText */}
<section className="relative flex min-h-[600px] items-center bg-[url('/kashmir.jpg')] bg-cover bg-center px-5 py-20 text-cornsilk-500 sm:min-h-[650px] sm:px-8 lg:px-16 xl:px-25">
    <div className="absolute inset-0 bg-black-forest-500/40"></div>

    <div className="relative z-10 w-full lg:w-1/2">
        <p className="text-sm font-semibold text-sunlit-clay-500">EXPLORE THE WORLD</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Your journey <br /> starts here.</h1>
        <p className="mt-6 max-w-md text-base text-cornsilk-700 sm:text-lg">Discover breathtaking destinations and book your next adventure with ease.</p>
        <Link to="/booking" className="mt-8 inline-block rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600">Explore Destinations</Link>
    </div>
</section>
{/* travelSection */}
<section id="travel" className="bg-black-forest-500 px-5 py-14 text-center text-cornsilk-500 sm:px-8 sm:py-16 lg:px-25">
    <p className="text-sm font-semibold text-sunlit-clay-500">TRAVEL BEYOND THE ORDINARY</p>
    <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Every journey tells a story.</h2>
    <p className="mx-auto mt-4 max-w-2xl text-sm text-black-forest-900 sm:text-base">Discover new places, create unforgettable memories, and make every journey worth remembering.</p>

    <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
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
    <section id="destinations" className="bg-cornsilk-500 px-5 py-14 text-black-forest-500 sm:px-8 sm:py-20 lg:px-25">
        <div className="mb-12 text-center">
            <p className="text-sm font-semibold text-olive-leaf-500">DESTINATIONS</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Popular Destinations</h2>
            <p className="mt-4 text-sm text-olive-leaf-400 sm:text-base">Explore some of the most beautiful places for your next adventure.</p>
        </div>
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {destinations.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
            ))}
        </div>
    </section>

{/* whyUsSection */}
        <section id="why-us" className="bg-black-forest-500 px-5 py-14 text-cornsilk-500 sm:px-8 sm:py-20 lg:px-25">
            <div className="mb-12 text-center">
                <p className="text-sm font-semibold text-sunlit-clay-500">WHY US</p>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Travel Made Simple</h2>
                <p className="mt-4 text-sm text-black-forest-900 sm:text-base">Everything you need to plan your perfect trip.</p>
            </div>
    <br />
            <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3 md:gap-10">
                <div>
                    <h3 className="text-xl font-semibold">Easy Booking</h3>
                    <p className="mt-3 text-sm text-black-forest-900 sm:text-base">Find your destination and book your trip with just a few clicks.</p>
                </div>

                <div>
                    <h3 className="text-xl font-semibold">Best Prices</h3>
                    <p className="mt-3 text-sm text-black-forest-900 sm:text-base">Explore great destinations at prices that fit your budget.</p>
                </div>

                <div>
                    <h3 className="text-xl font-semibold">Trusted Experience</h3>
                    <p className="mt-3 text-sm text-black-forest-900 sm:text-base">Enjoy a simple and reliable booking experience from start to finish.</p>
                </div>
            </div>
        </section>

{/* footer ke upar wala */}
        <section className="bg-cornsilk-500 px-5 py-14 text-center text-black-forest-500 sm:px-8 sm:py-20 lg:px-25">
            <h2 className="text-3xl font-bold sm:text-4xl">Ready for your next adventure?</h2>
            <p className="mt-4 text-sm text-olive-leaf-400 sm:text-base">Explore our destinations and start planning your next trip.</p>
            <Link to="/booking" className="mt-8 inline-block rounded-lg bg-sunlit-clay-500 px-6 py-3 font-semibold text-black-forest-500 transition hover:bg-sunlit-clay-600">Book Your Trip</Link>
        </section>

    </>
    );

}
