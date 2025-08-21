import { useEffect, useState } from 'react';
import { FaKey } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux'
import { sendOtp, signUp } from '../services/operations/authAPI';
import { Link, useNavigate } from 'react-router-dom';

function OtpVerification() {
    const [otp, setOtp] = useState('');
    const { loading, signupData } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!signupData) {
            navigate("/signup");
        }
    })

    const handleSubmit = (e) => {
        e.preventDefault();
        const {
            name,
            email,
            role,
            password,
            confirmPassword,
        } = signupData;
        dispatch(signUp(name, email, role, password, confirmPassword, otp, navigate))
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 bg-gray-100">
            <div className="max-w-md w-full bg-white p-8 rounded-lg border border-gray-300 shadow-lg">
                <div className="text-center">
                    <h2 className="text-2xl font-semibold text-gray-800">OTP Verification</h2>
                    <p className="mt-1 text-sm text-gray-600">Enter the OTP sent to your email/phone to verify your account.</p>
                </div>

                <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        {/* OTP Input */}
                        <div>
                            <label htmlFor="otp" className="block text-sm font-medium text-gray-700">OTP</label>
                            <input
                                id="otp"
                                name="otp"
                                type="text"
                                required
                                className="appearance-none rounded-md block w-full px-3 py-2 border border-gray-300 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="123456"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                                <FaKey className="h-5 w-5 text-blue-300 group-hover:text-white" />
                            </span>
                            Verify OTP
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default OtpVerification;
