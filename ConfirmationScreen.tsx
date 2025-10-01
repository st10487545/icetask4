import React from "react";
import { Booking } from "../types";

type ConfirmationScreenProps = {
  booking: Booking;
  onDone: () => void;
};

export function ConfirmationScreen({ booking, onDone }: ConfirmationScreenProps) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-3">Booking Confirmed</h2>
      <div className="flex gap-4 items-center">
        <img src={booking.car.imageUrl} alt={`${booking.car.make} ${booking.car.model}`} className="w-36 h-24 object-cover rounded" />
        <div>
          <div className="font-semibold text-lg">{booking.car.make} {booking.car.model}</div>
          <div className="text-sm text-gray-600">Days: {booking.days}</div>
          <div className="text-sm text-gray-700 mt-2">Amount due on pickup: <span className="font-bold">${booking.total.toFixed(2)}</span></div>
        </div>
      </div>
      <div className="mt-6 flex gap-3">
        <button onClick={onDone} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Back to Browse</button>
      </div>
    </div>
  );
}