import React from 'react';

function Navbar({ user, onLogout }) {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-900">CAE KPI Dashboard</h2>
          <p className="text-sm text-gray-600">{user?.name}</p>
        </div>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
