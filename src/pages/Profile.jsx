import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/users/me")
      .then(res => setUser(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!user) return <p className="p-6">Loading profile...</p>;

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-xl w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">
          User Profile
        </h2>

        <div className="space-y-4">
          <div>
            <p className="text-gray-500 text-sm">Name</p>
            <p className="font-medium">{user.name}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="font-medium">{user.email}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Role</p>
            <p className="font-medium">
              {user.role.replace("ROLE_", "")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;