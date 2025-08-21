import { Link, useNavigate } from "react-router-dom";
import flag from '../assets/flag.png'
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../services/operations/authAPI";
const Header = () => {
    const { isVerified, isInvestRegistered } = useSelector((state) => state.auth);
    const { token } = useSelector((state) => state.auth);
    // console.log(token);
    const user = useSelector((state) => state.profile.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleLogout = () => {
        dispatch(logout(navigate));
    }

    const handleReset = () => {
        localStorage.removeItem('applicationResponse');
        localStorage.removeItem('submittedForms');
    };
    const handleCheck = () => {
        console.log("check");
        console.log(user);
        console.log(isVerified, isInvestRegistered);
    }

    return (
        <header className="px-28 h-10 bg-[#0F4EA5] flex items-center">
            <img src={flag} alt="flag" className="h-4 mr-2" onClick={() => handleReset()} />
            <div className="text-white flex w-full justify-between">
                <p className="text-sm">भारत सरकार | Government of India</p>
                {/* <button onClick={handleCheck}>check</button> */}

                <div className="flex items-center">
                    {token ? <Link
                        to="/login"
                        className="px-2 py-1 text-xs bg-gray-800 text-white border-2 border-white rounded-full hover:bg-gray-800 mr-2"
                        onClick={handleLogout}
                    >
                        <span className="mx-1">Logout</span>
                    </Link> :
                        <Link
                            to="/login"
                            className="px-2 py-1 text-xs bg-gray-800 text-white border-2 border-white rounded-full hover:bg-gray-800 mr-2"
                        >
                            <span className="mx-1">Login</span>
                        </Link>

                    }
                    {
                        token ?
                            <Link
                                to="/startup-dashboard"
                                className="px-2 py-1 text-xs bg-gray-800 text-white border-2 border-white rounded-full hover:bg-gray-800 mr-2"
                            >
                                <span className="mx-1">Go to DashBoard</span>
                            </Link>
                            :
                            <Link
                                to="/signup"
                                className="px-2 py-1 text-xs bg-gray-800 text-white border-2 border-white rounded-full hover:bg-gray-800"
                            >
                                <span className="mx-1">Sign Up</span>
                            </Link>
                    }
                </div>
            </div>
        </header>
    );
};

export default Header;
