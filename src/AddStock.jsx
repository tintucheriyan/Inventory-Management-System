import { useEffect, useState } from "react";
import axios from "axios";

export default function AddStock() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    item: "",
    quantity: "",
    expiry_date: "",
    entry_number: "",
  });

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/items/")
      .then((res) => setItems(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  const submit = () => {
    axios
      .post("http://127.0.0.1:8000/api/stock/add/", form)
      .then(() => alert("Stock Added"))
      .catch(() => alert("Error adding stock"));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Goods In (Add Stock)</h1>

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

        <input
          type="date"
          className="p-2 border"
          onChange={(e) => setForm({ ...form, expiry_date: e.target.value })}
        />

        <input
          type="text"
          placeholder="Entry Number"
          className="p-2 border"
          onChange={(e) => setForm({ ...form, entry_number: e.target.value })}
        />
      </div>

      <button
        onClick={submit}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Stock
      </button>
    </div>
  );
}