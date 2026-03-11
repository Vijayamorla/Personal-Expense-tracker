import { Link } from 'react-router-dom';
import { BarChart3, PlusSquare } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="bg-white p-12 rounded-3xl shadow-xl max-w-4xl w-full text-center border border-gray-100">
                    <div className="mb-8">
                        <div className="text-6xl mb-6">🚀</div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
                            Welcome to Your Financial Hub!
                        </h1>
                        <p className="text-gray-600 text-lg md:text-xl mb-4">
                            Manage your finances effectively and keep track of your daily expenses with ease.
                        </p>
                        <p className="text-gray-500 text-md">
                            Track. Analyze. Optimize.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <Link
                            to="/dashboard"
                            className="group bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl hover:from-blue-100 hover:to-blue-200 transition duration-300 border-2 border-blue-200 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center justify-center">
                                <div className="bg-blue-500 p-4 rounded-full mb-4 group-hover:scale-110 transition duration-300">
                                    <BarChart3 className="w-12 h-12 text-white" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">View Expenses</h2>
                                <p className="text-gray-600 text-sm">Check your spending history & analytics</p>
                            </div>
                        </Link>

                        <Link
                            to="/add-expense"
                            className="group bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl hover:from-purple-100 hover:to-purple-200 transition duration-300 border-2 border-purple-200 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center justify-center">
                                <div className="bg-purple-500 p-4 rounded-full mb-4 group-hover:scale-110 transition duration-300">
                                    <PlusSquare className="w-12 h-12 text-white" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">Add Expense</h2>
                                <p className="text-gray-600 text-sm">Log a new transaction quickly</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
