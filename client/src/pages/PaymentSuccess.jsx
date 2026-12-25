import React from 'react';
import { Link } from 'react-router-dom';
import { FaTimesCircle } from 'react-icons/fa';

const PaymentFailed = () => {
  return (
    <div className='min-h-[70vh] flex flex-col items-center justify-center p-4'>
        <div className='bg-white p-10 rounded-3xl shadow-2xl max-w-mb w-full text-center border-red-500 transform transition-all hover:-translate-y1'>
            <FaTimesCircle className='text-red-500 text-7xl mx-auto mb-6 drop-shadow-2xl' />
            <h1 className='text-4xl font-black text-gray-900 mb-4'>Booking Confirmed!</h1>
            <p className='text-gray-500 mb-8 text-lg'>Your ticket has been booked successfully. A confirmation email has been sent to your register.</p>
            <div className='space-y-4'>
                <Link to="/dashboard" className='block w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-xl transition shadow-lg hover:shadow-xl'>
                    View My Tickets
                </Link>
                <Link to="/" className='block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-6 rounded-xl transition'> 
                    Discover More Events
                </Link>
            </div>
        </div>
    </div>
  );
};

export default PaymentFailed;