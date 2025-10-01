import React from "react";
import { Car } from "../types";

type AdminDashboardProps = {
  cars: Car[];
  makeInput: string;
  modelInput: string;
  priceInput: string;
  setMakeInput: React.Dispatch<React.SetStateAction<string>>;
  setModelInput: React.Dispatch<React.SetStateAction<string>>;
  setPriceInput: React.Dispatch<React.SetStateAction<string>>;
  handleAddCar: (e: React.FormEvent<HTMLFormElement>) => void;
};

export function AdminDashboard({
  cars,
  makeInput,
  modelInput,
  priceInput,
  setMakeInput,
  setModelInput,
  setPriceInput,
  handleAddCar,
}: AdminDashboardProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-semibold text-lg mb-3">Add a Car to Rent</h3>
        <form onSubmit={handleAddCar} className="space-y-3">
          <div>
            <label className="block text-sm">Make</label>
            <input value={makeInput} onChange={(e) => setMakeInput(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-md border" placeholder="Enter car make" title="Car make" />
          </div>
          <div>
            <label className="block text-sm">Model</label>
            <input value={modelInput} onChange={(e) => setModelInput(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-md border" placeholder="Enter car model" />
          </div>
          <div>
            <label className="block text-sm">Cost per day (USD)</label>
            <input value={priceInput} onChange={(e) => setPriceInput(e.target.value)} type="number" min={0} className="mt-1 w-48 px-3 py-2 rounded-md border" placeholder="e.g. 50" />
          </div>
          <div className="pt-2">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Add Car</button>
          </div>
          <div className="text-xs text-gray-500">After adding the car, input fields will be cleared automatically.</div>
        </form>
      </div>
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-semibold text-lg mb-3">Available Cars (preview)</h3>
        <div className="space-y-3 max-h-96 overflow-auto">
          {cars.map((c) => (
            <div key={c.id} className="flex items-center gap-3">
              <img src={c.imageUrl} alt={`${c.make} ${c.model}`} className="w-20 h-14 object-cover rounded" />
              <div>
                <div className="font-medium">{c.make} {c.model}</div>
                <div className="text-sm text-gray-600">${c.pricePerDay} / day</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}