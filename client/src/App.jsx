import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import EventDetail from './pages/EventDetail';
import PaymentFailed from './pages/PaymentFailed';
import PaymentSuccess from './pages/PaymentSuccess';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
// import { AuthContext } from './context/AuthContext';

function App() {

  return (
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home />} />
          {/* <Route path='/authcontext' element={<AuthContext />} /> */}
          <Route path='/register' element={<Register />} />
          <Route path='/events/:id' element={<EventDetail />} />
          <Route path='/login' element={<Login />} />
          {/* <Route path='/admin' element={<AdminDashboard />} /> */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path='/dashboard' element={<UserDashboard />} />
          <Route path='/bookings/:id' element={<PaymentFailed />} />
          <Route path='/bookings/:id/confirm' element={<PaymentSuccess />} />
        </Routes>
      </BrowserRouter>

  )
}

export default App;