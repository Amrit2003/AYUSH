import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
// import AdminRoute from './components/AdminRoute';
// import UserRoute from './components/UserRoute';
//import FormPage from "./components/FormPage";
//import CreateFormPage from "./components/CreateFormPage";
import Header from "./components/Header";
import Status from "./components/Status";
//import PendingApproval from "./components/PendingApproval";
import Dashboard from "./Pages/Dashboard";
import AdminRoute from "./components/AdminRoute";
import OtpVerification from "./Pages/OtpVerification";
import RegistrationForm from "./components/RegistrationForm";
import VideoUpload from "./Pages/VideoUpload";
import InvestRegister from "./components/InvestRegister";
import Startups from "./components/Startups";
import InvestorDashboard from "./components/InvestorDashboard";
import StartupDashboard from "./components/StartupDashboard";
import About from "./Pages/About";
import Contact from "./Pages/Contactus";
import PaymentPage from "./components/PaymentPage";

function App() {
    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* UserRoute */}
                <Route path="/form" element={<RegistrationForm />} />
                <Route path="/status" element={<Status />} />
                {/* // </UserRoute> */}

                {/* // <AdminRoute> */}
                <Route path='/invest-register' element={<InvestRegister />} />
                {/* // </AdminRoute> */}
                <Route path='/dashboard'
                    element={
                        <AdminRoute>
                            <Dashboard />
                        </AdminRoute>
                    }
                />
                <Route path="/verify-email" element={<OtpVerification />} />
                <Route path="/startups" element={<Startups/>} />
                <Route path="/video-upload" element={<VideoUpload />} />
                <Route path="/investor-dashboard" element={<InvestorDashboard />} />
                <Route path="/startup-dashboard" element={<StartupDashboard />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/payment" element={<PaymentPage />} />
            </Routes>
            <footer className="bg-blue-800 text-white p-4 mt-8">
                <div className="container mx-auto text-center">
                    <p>© 2023 Government Agency. All rights reserved.</p>
                    <p>
                        For assistance, please call 1-800-GOV-HELP or visit
                        our help center.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default App;
