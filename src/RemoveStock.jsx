import { useEffect, useState } from "react";
import axios from "axios";

export default function RemoveStock() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ item: "", quantity: "" });

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/items/")
      .then((res) => setItems(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  const submit = () => {
    axios
      .post("http://127.0.0.1:8000/api/stock/remove/", form)
      .then(() => alert("Stock Removed"))
      .catch(() => alert("Error removing stock"));
  };

  return (
    <div>
      <h1 className="text-2xl mb-4 font-bold">Goods Out (Remove Stock)</h1>

      <div className="grid grid-cols-2 gap-4 w-1/2">
        <select
          onChange={(e) => setForm({ ...form, item: e.target.value })}
          className="p-2 border"
        >
          <option>Select Item</option>
          {items.map((i) => (
            <option key={i.id} value={i.id}>{i.name}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantity"
          className="p-2 border"
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />
      </div>

      <button
        onClick={submit}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
      >
        Remove Stock
      </button>
    </div>
  );
}