
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";
import { AppProvider } from "./contexts/AppContext"; 
import { Navbar} from "./components/ui/navbar";

// Pages
import Dashboard from "./pages/Dashboard";
import POS from "./pages/POS";
import Inventory from "./pages/Inventory";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";
import Reports from "./pages/Reports";
import Customers from "./pages/Customers";
import Settings from "./pages/Settings";
import Home from "./pages/Home";
import BookingModal from "./pages/BookingPage";
import Footer from "./pages/Footer";
import Login from "./pages/Login";


function App() {
  return (
    <AppProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar/>    
             <Routes>
               <Route path="/" element={<Home />} />
               <Route path="/login" element={<Login/>}/>
               <Route path="/dashboard" element={<Dashboard />} />
               <Route path="/pos" element={<POS />} />
               <Route path="/inventory" element={<Inventory />} />
               <Route path="/menu" element={<Menu />} />
               <Route path="/orders" element={<Orders />} />
               <Route path="/reports" element={<Reports />} />
               <Route path="/customers" element={<Customers />} />
               <Route path="/settings" element={<Settings />} />
               <Route path="/bookingpage" element={<BookingModal/>}/>
               <Route path="*" element={<Navigate to="/" replace />} />
             </Routes>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </AppProvider>
  );
}

export default App;