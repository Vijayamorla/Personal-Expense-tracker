import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home, PlusCircle, List, Wallet } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="bg-white shadow-md border-b border-gray-200">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <Link to="/home" className="flex items-center gap-2 text-gray-800 hover:text-blue-600 transition group">
                        <div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-200 transition">
                            <Wallet className="w-6 h-6 text-blue-600" />
                        </div>
                        <span className="text-xl font-bold hidden md:inline">Expense Tracker</span>
                    </Link>

                    <div className="flex gap-2 md:gap-4 items-center">
                        <Link
                            to="/home"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
                        >
                            <Home size={20} />
                            <span className="hidden md:inline font-medium">Home</span>
                        </Link>

                        <Link
                            to="/dashboard"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
                        >
                            <List size={20} />
                            <span className="hidden md:inline font-medium">Expenses</span>
                        </Link>

                        <Link
                            to="/add-expense"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition shadow-md"
                        >
                            <PlusCircle size={20} />
                            <span className="hidden md:inline font-semibold">Add</span>
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                        >
                            <LogOut size={20} />
                            <span className="hidden md:inline font-medium">Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
