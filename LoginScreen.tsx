import React from "react";

type LoginScreenProps = {
  onLogin: (role: "admin" | "customer") => void;
};

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Welcome to CarBooker</h2>
      <p className="text-sm text-gray-600 mb-6">Choose how you want to login for this demo.</p>
      <div className="flex gap-4">
        <button onClick={() => onLogin("customer")} className="flex-1 py-3 bg-indigo-600 text-white rounded-lg shadow hover:opacity-95">
          Login as Customer
        </button>
        <button onClick={() => onLogin("admin")} className="flex-1 py-3 bg-gray-800 text-white rounded-lg shadow hover:opacity-95">
          Login as Admin
        </button>
      </div>
      <div className="mt-6 text-xs text-gray-500">(This is a demo — you can switch roles freely. To integrate real auth, add a backend or an auth provider.)</div>
    </div>
  );
}