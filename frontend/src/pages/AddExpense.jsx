import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ImageIcon, DollarSign, Tag, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const AddExpense = () => {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [image, setImage] = useState('');
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };

            await axios.post(
                'http://localhost:5000/api/expenses',
                {
                    title,
                    amount: parseFloat(amount),
                    category,
                    date,
                    image,
                },
                config
            );
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            setError('Failed to add expense');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
            <div className="max-w-3xl mx-auto p-4">
                <Link to="/dashboard" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 transition font-semibold">
                    <ArrowLeft size={20} className="mr-2" /> Back to Dashboard
                </Link>

                <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
                    <div className="text-center mb-8">
                        <div className="inline-block p-4 bg-blue-500 rounded-full mb-4">
                            <DollarSign className="w-10 h-10 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">
                            Add New Expense
                        </h2>
                        <p className="text-gray-600">Keep track of where your money goes.</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl mb-6 text-center text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                                <Tag size={18} className="text-blue-600" />
                                Expense Title
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Weekly Groceries"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                                <ImageIcon size={18} className="text-blue-600" />
                                Image URL (Optional)
                            </label>
                            <input
                                type="text"
                                placeholder="https://example.com/image.jpg"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                            />
                            {image && (
                                <div className="mt-3">
                                    <p className="text-sm text-gray-600 mb-2 font-medium">Image Preview:</p>
                                    <div className="w-full h-48 bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
                                        <img
                                            src={image}
                                            alt="Preview"
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.parentElement.innerHTML = '<div class="flex items-center justify-center h-full text-red-500 font-semibold"><p>Invalid image URL</p></div>';
                                            }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                                    <DollarSign size={18} className="text-blue-600" />
                                    Amount (₹)
                                </label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                                    <Tag size={18} className="text-blue-600" />
                                    Category
                                </label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white font-medium"
                                >
                                    <option value="Food">🍔 Food</option>
                                    <option value="Groceries">🛒 Groceries</option>
                                    <option value="Travel">✈️ Travel</option>
                                    <option value="Rent">🏠 Rent</option>
                                    <option value="Shopping">🛍️ Shopping</option>
                                    <option value="Entertainment">🎬 Entertainment</option>
                                    <option value="Health">❤️ Health</option>
                                    <option value="Other">📌 Other</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2 flex items-center gap-2">
                                <Calendar size={18} className="text-blue-600" />
                                Date
                            </label>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-600 shadow-lg transform transition hover:-translate-y-1 duration-200"
                        >
                            💰 Add Expense
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddExpense;
