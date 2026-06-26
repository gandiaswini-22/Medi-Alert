import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.log("Invalid user data in localStorage");
        setUser({ name: "", email: "" });
      }
    }
  }, []);

  return (
    <div className="container">
      <h2>Profile 👤</h2>

      <div className="medicine">
        <h3>Name: {user.name || "Laxmi"}</h3>
        <p>Email: {user.email || "laxmi@gamail.com"}</p>
      </div>
    </div>
  );
}

export default Profile;