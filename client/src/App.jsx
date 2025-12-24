import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import ProductDetails from './pages/ProductDetails';
import SearchResults from './pages/SearchResults';
import AdminPanel from './pages/AdminPanel';
import AdminOrders from './pages/AdminOrders';
import EditProduct from './pages/EditProduct';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/about" element={<About />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/admin/edit-product/:id" element={<EditProduct />} />
            </Routes>
          </main>
          <footer className="bg-dark text-white p-4 text-center">
            <p>&copy; 2024 Aggarwal Store. All rights reserved.</p>
          </footer>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
