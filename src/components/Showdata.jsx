import React, { useEffect, useState} from "react";
import axios from "axios";


 export function Showdata({ photo }) {

    console.log(photo);
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-gray-700 p-6">
      <div className="max-w-6xl mx-auto">
    
        <h1 className="text-5xl font-bold text-center text-white mb-10">
          🌟 Users List
        </h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {photo.map((user, index) => (
            <div
              key={user.id}
            //   className={`bg-gradient-to-r ${
            //     // colors[index % colors.length]
            //   } text-white shadow-2xl rounded-3xl p-6 hover:scale-105 transition duration-300`}
            >
              {/* User Image */}
              

              {/* User Details */}
              <h2 className="text-2xl font-bold text-center mb-3">
                {user.title}
              </h2>

             
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}