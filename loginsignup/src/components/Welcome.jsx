import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';

const Welcome = () => {
  const { currentUser } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-400 to-purple-500 text-white">
      <div className="bg-white text-gray-800 p-10 rounded-lg shadow-xl max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">Welcome!</h1>
        <p className="text-lg">
          Hello, <span className="font-semibold">{currentUser?.email}</span>
        </p>
        <p className="text-sm text-gray-500 mt-2">You've successfully logged in.</p>
        <button
          onClick={handleLogout}
          className="mt-6 bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Welcome;