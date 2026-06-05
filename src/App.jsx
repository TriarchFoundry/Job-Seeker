import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import Employees from './pages/Employees';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import CompanyReview from './pages/CompanyReview';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/employees" element={<Employees/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/companyreview" element={<CompanyReview />} />
      </Routes>
    </>
  );
}

export default App;