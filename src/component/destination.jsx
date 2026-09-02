import { Link } from "react-router-dom";

export default function DestinationCard({ destination }) {
    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-cornsilk-600 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="overflow-hidden">
                <img src={destination.image} alt={destination.name} className="h-60 w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-2xl font-semibold">{destination.name}</h3>
                <p className="mt-1 text-olive-leaf-500">{destination.location}</p>

                <div className="mt-auto flex items-center justify-between pt-6">
                    <p className="font-semibold text-black-forest-500">₹{destination.price}</p>
                    <Link to={`/details/${destination.id}`} className="rounded-lg bg-sunlit-clay-500 px-4 py-2 font-medium text-black-forest-500 transition hover:bg-sunlit-clay-600">View Details</Link>
                </div>
            </div>
        </div>
    );
}