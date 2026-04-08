// import React, { useState } from 'react'
import { FaDownload, FaStar } from 'react-icons/fa';
import { MdOutlineInstallMobile } from 'react-icons/md';
import { Link } from 'react-router';

const ShowApp = ({apps}) => {
    
    
    
    
    const {
        
        image,
        title,
        companyName,
        size,
        reviews,
        ratingAvg,
        downloads,
    } = apps;


  
    
    return (
      <div className="  bg-white rounded-3xl shadow overflow-hidden border border-gray-100 ">
        {/* Top Section */}
        <div className="p-6 flex gap-5">
          <img
            src={image}
            alt="WhatsApp"
            className="w-24 h-24 rounded-2xl shadow-md"
          />

          <div className="flex-1 pt-2">
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            <p className="text-green-600 font-medium">{companyName}</p>

            <div className="flex items-center gap-1 mt-3">
              <span className="text-lg font-semibold ml-2">{ratingAvg}</span>
              <span className="text-gray-500 text-sm ml-3">{reviews}</span>
            </div>
          </div>
        </div>

        {/* Info Bar */}
        <div className="flex justify-around border-t border-b py-4 text-center">
          <div>
            <p className="text-2xl font-bold text-gray-800">{size}</p>
            <p className="text-xs text-gray-500 -mt-1">MB</p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 text-2xl font-bold text-gray-800">
             {downloads} <FaDownload className="text-xl ml-1" />
            </div>
            <p className="text-xs text-gray-500">Downloads</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{ratingAvg}</p>
            <p className="text-xs text-gray-500">Rating</p>
          </div>
        </div>

        {/* Install Button */}
        <div className="p-6">
          <Link to={`/apps/details/${apps.id}`}  className="w-full cursor-pointer bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold py-4 rounded-2xl text-lg flex items-center justify-center gap-2 transition-all active:scale-95">
            <MdOutlineInstallMobile size={26} />
            Details/Info
          </Link>
          <p className="text-center text-xs text-gray-500 mt-4">
            Contains ads • In-app purchases
          </p>
        </div>
      </div>
    );
};

export default ShowApp;