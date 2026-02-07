import Login from "./components/Login";
import ItemList from "./components/ItemList";
import Navbar from "./components/Navbar";

function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      {token && <Navbar />}
      {token ? <ItemList /> : <Login />}
    </>
  );
}

export default App;
