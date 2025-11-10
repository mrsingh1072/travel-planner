import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PlanGenerator from './pages/PlanGenerator';
import DestinationDetails from './pages/DestinationDetails';
import MyPlans from './pages/MyPlans';
import AdminPanel from './pages/AdminPanel';
import PlanDetails from './pages/PlanDetails';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/generate" element={<PrivateRoute><PlanGenerator /></PrivateRoute>} />
            <Route path="/destination/:id" element={<DestinationDetails />} />
            <Route path="/my-plans" element={<PrivateRoute><MyPlans /></PrivateRoute>} />
            <Route path="/plan/:id" element={<PrivateRoute><PlanDetails /></PrivateRoute>} />
            <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

