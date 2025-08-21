import { Link, useLocation } from "react-router-dom";
import ayushLogo from "../assets/ayush-ministry.png";
import { useSelector } from "react-redux";

function Navbar() {
    const location = useLocation();
    const { isVerified, isInvestRegistered } = useSelector(
        (state) => state.auth
    );
    const user = useSelector((state) => state.profile.user);
    console.log(isVerified, isInvestRegistered);

    return (
      <div className="bg-[#f8f8f8] text-[#000000] top-0 z-50 sticky">
        <div className="container mx-auto px-24 p-1 flex gap-32 items-center">
          <Link to="/" className="flex items-center">
            <img src={ayushLogo} alt="Ayush Ministry" className="h-16 mr-2" />
          </Link>
          <span className="text-xl font-bold">Ayush Startup Portal</span>
        </div>
        <div className="bg-[#0F4EA5] px-24 h-12 w-[98.7vw] flex flex-row justify-start text-white">
          <Link
            to="/"
            className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${
              location.pathname === "/" ? "bg-[#a8ccfe] text-black" : ""
            }`}
          >
            Home
          </Link>
          {user?.role == "StartUp" && !isVerified && (
            <Link
              to="/form"
              className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${
                location.pathname === "/form" ? "bg-[#a8ccfe] text-black" : ""
              }`}
            >
              Forms
            </Link>
          )}
          {/* {user?.role == "StartUp" && !isInvestRegistered && ( */}
          {user?.role == "StartUp" && (
            <Link
              to="/invest-register"
              className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${
                location.pathname === "/invest-register"
                  ? "bg-[#a8ccfe] text-black"
                  : ""
              }`}
            >
              Invest Register
            </Link>
          )}

          <Link
            to="/startups"
            className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${
              location.pathname === "/startups" ? "bg-[#a8ccfe] text-black" : ""
            }`}
          >
            Startups
          </Link>
          

          {user?.role == "Investor" && (
            <Link
              to="/investor-dashboard"
              className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${
                location.pathname === "/investor-dashboard"
                  ? "bg-[#a8ccfe] text-black"
                  : ""
              }`}
            >
              Investor Dashboard
            </Link>
          )}
          {user?.role == "StartUp" && (
            <Link
              to="/startup-dashboard"
              className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${
                location.pathname === "/startup-dashboard"
                  ? "bg-[#a8ccfe] text-black"
                  : ""
              }`}
            >
              Startup Dashboard
            </Link>
          )}
          {/* <Link
                    to="/create-form"
                    className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${location.pathname === "/create-form"
                        ? "bg-[#a8ccfe] text-black"
                        : ""
                        }`}
                >
                    Create Form
                </Link> */}
          {/* <Link
                    to="/status"
                    className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${location.pathname === "/status"
                        ? "bg-[#a8ccfe] text-black"
                        : ""
                        }`}
                >
                    Status
                </Link> */}
          {/* <Link
                    to="/pending-approval"
                    className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${location.pathname === "/pending-approval"
                        ? "bg-[#a8ccfe] text-black"
                        : ""
                        }`}
                >
                    Pending Approval
                </Link> */}<Link
            to="/about"
            className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${
              location.pathname === "/about" ? "bg-[#a8ccfe] text-black" : ""
            }`}
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className={`h-full px-6 flex items-center hover:bg-[#a8ccfe] hover:text-black ${
              location.pathname === "/contact" ? "bg-[#a8ccfe] text-black" : ""
            }`}
          >
            Contact Us
          </Link>
        </div>
      </div>
    );
}

export default Navbar;
