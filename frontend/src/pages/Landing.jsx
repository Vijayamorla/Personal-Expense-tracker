import { Link } from 'react-router-dom';
import { TrendingUp, Shield, Zap, BarChart3 } from 'lucide-react';

const Landing = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            <div className="max-w-6xl mx-auto px-4 py-16">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <div className="mb-6">
                        <span className="text-6xl">💰</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-6">
                        Personal Expense Tracker
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Take control of your finances. Track expenses, analyze spending patterns, and achieve your financial goals.
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link
                            to="/login"
                            className="px-8 py-4 bg-blue-500 text-white rounded-xl font-semibold text-lg hover:bg-blue-600 transition shadow-lg hover:shadow-xl"
                        >
                            Login
                        </Link>
                        <Link
                            to="/signup"
                            className="px-8 py-4 bg-purple-500 text-white rounded-xl font-semibold text-lg hover:bg-purple-600 transition shadow-lg hover:shadow-xl"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition">
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                            <TrendingUp className="w-6 h-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Track Growth</h3>
                        <p className="text-gray-600 text-sm">Monitor your spending habits and watch your savings grow over time.</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                            <Shield className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Secure Data</h3>
                        <p className="text-gray-600 text-sm">Your financial information is encrypted and protected with industry-standard security.</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                            <Zap className="w-6 h-6 text-purple-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Fast & Easy</h3>
                        <p className="text-gray-600 text-sm">Add expenses in seconds with our intuitive and user-friendly interface.</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition">
                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                            <BarChart3 className="w-6 h-6 text-orange-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Analytics</h3>
                        <p className="text-gray-600 text-sm">Get insights into your spending with detailed reports and visualizations.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;
