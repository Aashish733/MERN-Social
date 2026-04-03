import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Loading } from "../components/Loading";

const Search = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchUsers() {
    if (!search.trim()) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get("/api/user/all?search=" + search.trim());
      setUsers(data.users);
    } catch (error: any) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      fetchUsers();
    }
  };

  return (
    <div className="flex flex-col items-center p-4 sm:p-6 max-w-xl mx-auto pb-20 md:pb-10">
      <div className="w-full flex gap-2 mt-4">
        <input
          type="text"
          placeholder="Search users"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyPress}
          className="flex-1 px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={fetchUsers}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          Search
        </button>
      </div>

      <div className="w-full mt-6">
        {loading && (
          <div className="text-gray-500 flex justify-center">
            <Loading />
          </div>
        )}
        {error && <p className="text-red-500">{error}</p>}

        {users.length > 0 ? (
          <div className="mt-4 space-y-2">
            {users.map((user) => (
              <div key={user._id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <Link to={`/user/${user._id}`}>
                  <img
                    src={user.profilePic?.url || "/default.jpg"}
                    alt="profile"
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-offset-1"
                  />
                </Link>
                <div>
                  <Link to={`/user/${user._id}`}>
                    <p className="font-semibold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                      {user.name}
                    </p>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !loading && search && <p className="text-gray-400 mt-4">No users found</p>
        )}
      </div>
    </div>
  );
};

export default Search;
