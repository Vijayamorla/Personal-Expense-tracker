import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import Home from './pages/Home';
import Navbar from './components/Navbar';
// import ProtectedRoute from './components/ProtectedRoute'; // To be implemented

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen font-inter">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/home" element={<Home />} />
            <Route path="/add-expense" element={<AddExpense />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
