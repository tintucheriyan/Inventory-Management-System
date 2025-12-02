import { useEffect, useState } from "react";
import axios from "axios";

export default function StockReport() {
  const [report, setReport] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/stock/report/")
      .then((res) => setReport(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl mb-4 font-bold">Stock Report</h1>

      {report.map((item) => (
        <div key={item.item_id} className="mb-6 border p-4 rounded bg-white shadow">
          <h2 className="text-xl font-semibold">{item.item_name}</h2>
          <p>Total Stock: {item.total_quantity}</p>

          <table className="w-full mt-4 border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 border">Qty</th>
                <th className="p-2 border">Expiry</th>
                <th className="p-2 border">Entry Number</th>
                <th className="p-2 border">Date Added</th>
              </tr>
            </thead>

            <tbody>
              {item.batches.map((b) => (
                <tr key={b.id}>
                  <td className="p-2 border">{b.quantity}</td>
                  <td className="p-2 border">{b.expiry_date || "-"}</td>
                  <td className="p-2 border">{b.entry_number || "-"}</td>
                  <td className="p-2 border">{b.date_added}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      ))}
    </div>
  );
}