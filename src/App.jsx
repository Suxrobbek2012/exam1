import React, { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const renderUser = () => {
    fetch("https://randomuser.me/api/?results=100")
      .then((res) => res.json())
      .then((info) => {
        setData(info.results);
      });
  };

  useEffect(() => {
    renderUser();
  }, []);

  const filteredData = data.filter((item) =>
    `${item.name.first} ${item.name.last}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-center">User List</h1>
        <input
          type="text"
          placeholder="Search user..."
          className="border border-gray-400 rounded-lg px-4 py-2 w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredData.map((item, id) => (
          <div
            key={id}
            className="bg-white rounded-lg shadow-lg p-4 text-center hover:scale-105 transition duration-300"
          >
            <img
              src={item.picture.large}
              alt="user"
              className="rounded-full mx-auto mb-4"
            />
            <h2 className="text-lg font-semibold">
              {item.name.title} {item.name.first} {item.name.last}
            </h2>
            <button
              onClick={() => setSelectedUser(item)}
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300"
            >
              More info
            </button>
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="hover:scale-200 transition-transform bg-white rounded-lg shadow-lg p-6 w-80 relative animate-[zoomIn_0.3s_ease]">
            <button
              className="absolute top-2 right-3 text-gray-500 hover:text-red-500"
              onClick={() => setSelectedUser(null)}
            >
              ✖
            </button>
            <img
              src={selectedUser.picture.large}
              alt="user"
              className="rounded-full mx-auto mb-4"
            />
            <h2 className="text-xl font-bold text-center">
              {selectedUser.name.first} {selectedUser.name.last}
            </h2>
            <p className="text-center mt-2">{selectedUser.email}</p>
            <p className="text-center">{selectedUser.phone}</p>
            <p className="text-center">
              {selectedUser.location.city}, {selectedUser.location.country}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
