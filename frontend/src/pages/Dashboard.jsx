import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Trash2, Calendar, Tag, ShoppingBag, Coffee, Plane, Home as HomeIcon, Sparkles, Heart, Dumbbell, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

// Category color mapping with lighter colors
const categoryColors = {
    Food: { bg: 'bg-orange-100', border: 'border-orange-300', text: 'text-orange-700', icon: Coffee },
    Groceries: { bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-700', icon: ShoppingBag },
    Travel: { bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-700', icon: Plane },
    Rent: { bg: 'bg-purple-100', border: 'border-purple-300', text: 'text-purple-700', icon: HomeIcon },
    Shopping: { bg: 'bg-pink-100', border: 'border-pink-300', text: 'text-pink-700', icon: ShoppingBag },
    Entertainment: { bg: 'bg-yellow-100', border: 'border-yellow-300', text: 'text-yellow-700', icon: Sparkles },
    Health: { bg: 'bg-teal-100', border: 'border-teal-300', text: 'text-teal-700', icon: Heart },
    Other: { bg: 'bg-gray-100', border: 'border-gray-300', text: 'text-gray-700', icon: Dumbbell },
};

const Dashboard = () => {
    const [expenses, setExpenses] = useState([]);
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExpenses = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                };
                const { data } = await axios.get('http://localhost:5000/api/expenses', config);
                setExpenses(data);
            } catch (error) {
                console.error("Error fetching expenses:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchExpenses();
        }
    }, [user]);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this expense?")) {
            try {
                const token = localStorage.getItem('token');
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/expenses/${id}`, config);
                setExpenses(expenses.filter((expense) => expense._id !== id));
            } catch (error) {
                console.error("Error deleting expense:", error);
            }
        }
    };

    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
                <div className="text-2xl text-gray-600">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 mb-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">My Expenses</h1>
                            <p className="text-gray-600 mt-1">Track and manage your spending</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600">Total Expenses</p>
                            <p className="text-3xl font-bold text-blue-600">₹{totalExpenses.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                {/* Expenses Grid */}
                {expenses.length === 0 ? (
                    <div className="bg-white p-12 rounded-2xl shadow-md border border-gray-100 text-center">
                        <div className="text-6xl mb-4">📊</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">No expenses found</h2>
                        <p className="text-gray-600 mb-6">Start tracking your expenses by adding one!</p>
                        <Link
                            to="/add-expense"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition shadow-md"
                        >
                            <PlusCircle size={20} />
                            Add Your First Expense
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {expenses.map((expense) => {
                            const categoryStyle = categoryColors[expense.category] || categoryColors.Other;
                            const IconComponent = categoryStyle.icon;

                            return (
                                <div
                                    key={expense._id}
                                    className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition"
                                >
                                    {/* Image */}
                                    {expense.image && (
                                        <div className="w-full h-48 overflow-hidden">
                                            <img
                                                src={expense.image}
                                                alt={expense.title}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                }}
                                            />
                                        </div>
                                    )}

                                    {/* Category Header */}
                                    <div className={`${categoryStyle.bg} ${categoryStyle.border} border-b-2 px-4 py-3 flex items-center gap-2`}>
                                        <IconComponent className={`w-5 h-5 ${categoryStyle.text}`} />
                                        <span className={`font-semibold ${categoryStyle.text}`}>{expense.category}</span>
                                    </div>

                                    {/* Content */}
                                    <div className="p-4">
                                        <h3 className="text-xl font-bold text-gray-800 mb-3">{expense.title}</h3>

                                        <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                                            <Calendar className="w-4 h-4" />
                                            <span>{new Date(expense.date).toLocaleDateString()}</span>
                                        </div>

                                        <div className="flex items-center justify-between mt-4">
                                            <div className="text-2xl font-bold text-blue-600">
                                                ₹{expense.amount.toFixed(2)}
                                            </div>
                                            <button
                                                onClick={() => handleDelete(expense._id)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
