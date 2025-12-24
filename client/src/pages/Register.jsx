import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await register(username, email, password);
        if (res.success) {
            alert('Registration Successful! Please login.');
            navigate('/login');
        } else {
            alert(res.message);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 px-4">
            <div className="bg-white p-6 md:p-8 rounded shadow-md w-full max-w-md">
                <h2 className="text-xl md:text-2xl font-bold mb-5 md:mb-6 text-center text-primary">Create Account</h2>
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border p-3 rounded text-base focus:outline-none focus:ring-2 focus:ring-primary" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border p-3 rounded text-base focus:outline-none focus:ring-2 focus:ring-primary" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border p-3 rounded text-base focus:outline-none focus:ring-2 focus:ring-primary" required />
                    </div>
                    <button type="submit" className="w-full bg-primary text-white py-3 rounded hover:bg-green-700 transition min-h-[48px] font-medium text-base">Register</button>
                </form>
                <div className="mt-4 text-center text-sm">
                    Already have an account? <Link to="/login" className="text-secondary hover:underline">Login here</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
