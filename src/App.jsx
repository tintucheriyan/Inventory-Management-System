import React from 'react';
import StockReport from './stockReport';
import AddStock from './AddStock';
import RemoveStock from './RemoveStock';
import Items from './master/Items';
import { Route,Routes} from 'react-router-dom';
import Sidebar from './sidebar';
import Navbar from './Navbar';
import AddItem from './AddItem';
function App() {
  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="ml-64 mt-4 p-6">
        <Routes>
          <Route path="/items" element={<Items />} />
          <Route path="/add-stock" element={<AddStock />} />
          <Route path="/add-item" element={<AddItem />} />
          <Route path="/remove-stock" element={<RemoveStock />} />
          <Route path="/stock-report" element={<StockReport />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
