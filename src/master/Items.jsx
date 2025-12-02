import { useEffect, useState } from "react";
import axios from "axios";

export default function Items() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/items/")
      .then((res) => setItems(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Item Master</h1>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Expiry?</th>
            <th className="p-2 border">Entry No?</th>
          </tr>
        </thead>

        <tbody>
          {items.map((i) => (
            <tr key={i.id}>
              <td className="p-2 border">{i.name}</td>
              <td className="p-2 border">{i.description}</td>
              <td className="p-2 border">{i.has_expiry ? "Yes" : "No"}</td>
              <td className="p-2 border">{i.has_entry_number ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
