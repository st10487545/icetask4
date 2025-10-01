import React from "react";
import { motion } from "framer-motion";
import { Car } from "../types";

type CustomerDashboardProps = {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  cars: Car[];
  onBook: (car: Car) => void;
};

export function CustomerDashboard({ query, setQuery, cars, onBook }: CustomerDashboardProps) {
  return (
    <div>
      <div className="mb-4 flex gap-3">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by make or model..." className="flex-1 px-3 py-2 rounded-md border" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <motion.div whileHover={{ scale: 1.02 }} key={car.id} className="bg-white rounded-2xl shadow overflow-hidden">
            <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-40 object-cover" />
            <div className="p-3">
              <div className="font-semibold">{car.make} {car.model}</div>
              <div className="text-sm text-gray-600">${car.pricePerDay} / day</div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => onBook(car)} className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg">Book</button>
                <button className="px-3 py-2 border rounded-lg">Details</button>
              </div>
            </div>
          </motion.div>
        ))}
        {cars.length === 0 && <div className="text-center text-gray-500 py-12 col-span-full">No cars match your search.</div>}
      </div>
    </div>
  );
}