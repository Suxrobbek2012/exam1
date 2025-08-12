import React, { useEffect, useState } from 'react'

const App = () => {
  const [data, setData] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const renderUser = () => {
    fetch("https://randomuser.me/api/?results=20")
      .then(res => res.json())
      .then(info => setData(info.results));
  };

  useEffect(() => {
    renderUser();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <h1 className="text-center text-3xl font-bold text-blue-600 mb-8 hover:text-green-500 transition-colors duration-300">
        Random Users
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((item, id) => (
          <div
            key={id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={item.picture.large}
              alt={`${item.name.first} ${item.name.last}`}
              className="w-full h-56 object-cover"
            />
            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold text-gray-800">
                {item.name.title} {item.name.first} {item.name.last}
              </h2>
              <button
                onClick={() => setSelectedUser(item)}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg 
                             hover:bg-green-500"
              >
                More Info
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-lg p-6 w-96 relative transform transition-all duration-300 scale-100 hover:scale-[2.3]">
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-lg font-bold"
            >
              ✕
            </button>

            <div className="text-center">
              <img
                src={selectedUser.picture.large}
                alt={`${selectedUser.name.first} ${selectedUser.name.last}`}
                className="w-28 h-28 rounded-full mx-auto shadow-md"
              />
              <h2 className="mt-4 text-xl font-bold text-gray-800">
                {selectedUser.name.title} {selectedUser.name.first} {selectedUser.name.last}
              </h2>
              <p className="text-gray-600">{selectedUser.email}</p>
              <p className="text-gray-600">{selectedUser.phone}</p>
              <p className="text-gray-600">
                {selectedUser.location.city}, {selectedUser.location.country}
              </p>
              <p className="text-gray-600">Age: {selectedUser.dob.age}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
