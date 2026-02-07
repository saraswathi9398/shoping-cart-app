import axios from "axios";
import { useEffect, useState } from "react";

export default function ItemList() {
  const [items, setItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/items")
      .then(res => setItems(res.data));
  }, []);

  const addToCart = async (id) => {
    await axios.post(
      "http://localhost:5000/api/carts",
      { itemId: id },
      { headers: { Authorization: token } }
    );
    alert("Item added to cart");
  };

  return (
    <div>
      {items.map(item => (
        <div key={item._id}>
          {item.name} - ₹{item.price}
          <button onClick={() => addToCart(item._id)}>Add</button>
        </div>
      ))}
    </div>
  );
}
