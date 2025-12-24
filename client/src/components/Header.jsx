import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
    const { user, logout } = useAuth();
    const { totalItems } = useCart();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
            setMobileMenuOpen(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
        setMobileMenuOpen(false);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <>
            <header className="bg-primary text-white shadow-md sticky top-0 z-50">
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                    {/* Hamburger Menu Button (Mobile) */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 hover:bg-green-700 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-white"
                        aria-label="Toggle menu"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>

                    {/* Logo */}
                    <Link to="/" className="text-xl md:text-2xl font-bold tracking-tight hover:opacity-90">
                        Aggarwal Store
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-6 items-center">
                        <Link to="/" className="hover:text-green-200 transition">Home</Link>
                        <Link to="/categories" className="hover:text-green-200 transition">Categories</Link>
                        <Link to="/about" className="hover:text-green-200 transition">About Us</Link>
                    </nav>

                    {/* Desktop Search Bar */}
                    <form onSubmit={handleSearch} className="hidden lg:flex items-center bg-white rounded-full px-3 py-1 mx-4 max-w-sm w-full shadow-inner">
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="bg-transparent border-none focus:outline-none text-gray-700 w-full px-2"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button type="submit" className="text-primary hover:text-green-700 p-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                    </form>

                    {/* Desktop User Actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        {user ? (
                            <>
                                <span className="text-sm">Hi, {user.username}</span>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="text-sm bg-secondary text-white px-3 py-2 rounded hover:bg-orange-600 transition">
                                        Admin Panel
                                    </Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="text-sm bg-white text-primary px-4 py-2 rounded hover:bg-gray-100 transition font-medium"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="text-sm bg-white text-primary px-4 py-2 rounded hover:bg-gray-100 transition font-medium">
                                Login
                            </Link>
                        )}
                    </div>

                    {/* Cart Icon (Always visible) */}
                    <Link to="/cart" className="relative p-2 hover:bg-green-700 rounded-full transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </header>

            {/* Mobile Menu Backdrop */}
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                    onClick={closeMobileMenu}
                ></div>
            )}

            {/* Mobile Slide-in Menu */}
            <div className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white z-50 transform transition-transform duration-300 ease-in-out md:hidden ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    {/* Mobile Menu Header */}
                    <div className="bg-primary text-white p-4 flex justify-between items-center">
                        <h2 className="text-xl font-bold">Menu</h2>
                        <button
                            onClick={closeMobileMenu}
                            className="p-2 hover:bg-green-700 rounded-lg transition"
                            aria-label="Close menu"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Mobile Search */}
                    <div className="p-4 border-b">
                        <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-full px-4 py-2">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="bg-transparent border-none focus:outline-none text-gray-700 w-full"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button type="submit" className="text-primary hover:text-green-700 p-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </form>
                    </div>

                    {/* Mobile Navigation Links */}
                    <nav className="flex-1 overflow-y-auto">
                        <Link
                            to="/"
                            onClick={closeMobileMenu}
                            className="block px-6 py-4 text-gray-800 hover:bg-green-50 hover:text-primary transition border-b text-lg font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            to="/categories"
                            onClick={closeMobileMenu}
                            className="block px-6 py-4 text-gray-800 hover:bg-green-50 hover:text-primary transition border-b text-lg font-medium"
                        >
                            Categories
                        </Link>
                        <Link
                            to="/about"
                            onClick={closeMobileMenu}
                            className="block px-6 py-4 text-gray-800 hover:bg-green-50 hover:text-primary transition border-b text-lg font-medium"
                        >
                            About Us
                        </Link>

                        {/* User Section in Mobile Menu */}
                        {user ? (
                            <>
                                <div className="px-6 py-4 bg-green-50 border-b">
                                    <p className="text-sm text-gray-600">Logged in as</p>
                                    <p className="font-semibold text-primary">{user.username}</p>
                                </div>
                                {user.role === 'admin' && (
                                    <Link
                                        to="/admin"
                                        onClick={closeMobileMenu}
                                        className="block px-6 py-4 text-white bg-secondary hover:bg-orange-600 transition text-lg font-medium text-center"
                                    >
                                        Admin Panel
                                    </Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-6 py-4 text-red-600 hover:bg-red-50 transition border-b text-lg font-medium"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                onClick={closeMobileMenu}
                                className="block px-6 py-4 text-white bg-primary hover:bg-green-700 transition text-lg font-medium text-center"
                            >
                                Login
                            </Link>
                        )}
                    </nav>
                </div>
            </div>
        </>
    );
};

export default Header;
