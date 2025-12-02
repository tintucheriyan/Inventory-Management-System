import { useState } from "react";
import axios from "axios";

export default function AddItem() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    has_expiry: false,
    has_entry_number: false
  });

  const submit = () => {
    axios
      .post("http://127.0.0.1:8000/api/items/add/", form)
      .then(() => {alert("Item Added Successfully");
      setForm({
          name: "",
          description: "",
          has_expiry: false,
          has_entry_number: false
          })
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add New Item</h1>

      <input
        type="text"
        placeholder="Item Name" value={form.name}
        className="p-2 border block mb-3"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <textarea
        placeholder="Description"  value={form.description}
        className="p-2 border block mb-3"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <label>
        <input
          type="checkbox"  checked={form.has_expiry}
          onChange={(e) => setForm({ ...form, has_expiry: e.target.checked })}
        />
        Has Expiry Date?
      </label>
      <br />

      <label>
        <input
          type="checkbox"  checked={form.has_entry_number}
          onChange={(e) =>
            setForm({ ...form, has_entry_number: e.target.checked })
          }
        />
        Has Entry Number?
      </label>

      <br /><br />

      <button
        onClick={submit}
        className="bg-green-600 text-white px-4 py-2"
      >
        Add Item
      </button>
    </div>
  );
}
