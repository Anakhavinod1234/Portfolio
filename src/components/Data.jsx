
import React, { useEffect, useState } from "react";

function Data() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        console.log("response", response);
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        console.log("data", data);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 p-8">

      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-center text-white mb-12 tracking-wide">
        User Directory
      </h1>

      {/* Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

        {users.map((user) => (
          <div
            key={user.id}
            className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 p-6 shadow-2xl hover:-translate-y-3 hover:shadow-blue-500/30 transition-all duration-500"
          >

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition duration-500"></div>

            {/* Avatar */}
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                {user.name.charAt(0)}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  {user.name}
                </h2>

                <p className="text-gray-300 text-sm">
                  @{user.username}
                </p>
              </div>
            </div>

            {/* Info */}
            <div className="relative z-10 mt-6 space-y-2">
              <p className="text-gray-200">
                📧 {user.email}
              </p>

              <p className="text-gray-300">
                🏢 {user.company.name}
              </p>

              <p className="text-gray-400 text-sm">
                🌍 {user.address.city}
              </p>
            </div>

            {/* Button */}
            <button
              onClick={() => setSelectedUser(user)}
              className="relative z-10 mt-6 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:scale-105 hover:shadow-lg transition duration-300"
            >
              View Profile
            </button>
          </div>
        ))}

      </div>

      {/* Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">

          <div className="bg-white w-full max-w-lg rounded-3xl p-8 relative shadow-2xl animate-[fadeIn_0.3s_ease]">

            {/* Close Button */}
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-4 right-4 bg-red-500 text-white w-10 h-10 rounded-full hover:bg-red-600"
            >
              ✕
            </button>

            {/* User Details */}
            <div className="flex flex-col items-center text-center">

              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-4xl text-white font-bold shadow-lg">
                {selectedUser.name.charAt(0)}
              </div>

              <h2 className="text-3xl font-bold mt-4 text-gray-800">
                {selectedUser.name}
              </h2>

              <p className="text-gray-500">
                @{selectedUser.username}
              </p>

            </div>

            {/* Full Details */}
            <div className="mt-8 space-y-4 text-gray-700">

              <p>
                <span className="font-bold">📧 Email:</span>{" "}
                {selectedUser.email}
              </p>

              <p>
                <span className="font-bold">📞 Phone:</span>{" "}
                {selectedUser.phone}
              </p>

              <p>
                <span className="font-bold">🌐 Website:</span>{" "}
                {selectedUser.website}
              </p>

              <p>
                <span className="font-bold">🏢 Company:</span>{" "}
                {selectedUser.company.name}
              </p>

              <p>
                <span className="font-bold">💼 Catch Phrase:</span>{" "}
                {selectedUser.company.catchPhrase}
              </p>

              <p>
                <span className="font-bold">🏠 Address:</span>{" "}
                {selectedUser.address.street},{" "}
                {selectedUser.address.suite},{" "}
                {selectedUser.address.city}
              </p>

              <p>
                <span className="font-bold">📍 Zipcode:</span>{" "}
                {selectedUser.address.zipcode}
              </p>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Data;