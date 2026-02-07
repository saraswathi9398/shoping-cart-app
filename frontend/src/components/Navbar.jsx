import axios from "axios";

export default function Navbar() {
  const logout = async () => {
    await axios.post(
      "http://localhost:5000/api/users/logout",
      {},
      { headers: { Authorization: localStorage.getItem("token") } }
    );
    localStorage.removeItem("token");
    window.location.reload();
  };

  return <button onClick={logout}>Logout</button>;
}
