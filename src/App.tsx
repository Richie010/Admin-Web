import AddProduct from './components/AddProduct'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Hardware from './components/HardwareProductList';
import ProductDetails from './components/ProductOverview';
import ContactUs from './components/Contactus';
import AddWorker from './components/AddWorker';
import EmployeeLayout from './components/EmployeeLayout';
import WorkerList from './components/WorkerList';
import BookedWorkers from './components/BookedWorkers';
import './App.css'

function App() {
  return (
     <Router>
      
      <Header />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/AddProduct" element={<AddProduct />}/>
        <Route path="/hardware" element={<Hardware />} />
        <Route path="/product/:prdid" element={<ProductDetails />} />

        <Route path="/employees" element={<EmployeeLayout />}>

    <Route path="add" element={<AddWorker />} />
    <Route path="list" element={<WorkerList />} />
<Route path="/employees/booked" element={<BookedWorkers />} />

      </Route>
      </Routes>
    </Router>
  );
}

export default App;