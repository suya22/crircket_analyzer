import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddMatch from './pages/AddMatch';
import Analysis from './pages/Analysis';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <PrivateRoute>
              <Dashboard />
              </PrivateRoute>
          } />
          <Route path="/add-match" element={
            <PrivateRoute>
              <AddMatch /></PrivateRoute>
          } />
          <Route path="/analysis" element={
            <PrivateRoute>
              <Analysis />
              </PrivateRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;