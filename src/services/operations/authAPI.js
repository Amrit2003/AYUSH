import { toast } from "react-hot-toast"

import { setIsVerified, setLoading, setToken } from "../../slices/authSlice"
import { authEndPoints } from "../apis"
import { apiConnector } from "../apiConnector"
import { setUser } from "../../slices/profileSlice";

const {
    SENDOTP_API,
    SIGNUP_API,
    LOGIN_API,
} = authEndPoints;

export function sendOtp(email, navigate) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...")
        dispatch(setLoading(true))
        try {
            console.log(SENDOTP_API)
            // console.log(email)
            const response = await apiConnector("POST", SENDOTP_API, {
                email,
            })
            if (!response.data.success) {
                throw new Error(response.data.message)
            }

            toast.success("OTP Sent Successfully")
            navigate("/verify-email")
        } catch (error) {
            console.log("SENDOTP API ERROR............", error)
            if (error?.response?.data?.isUserPresent) {
                toast.error("User already registered");
            }
            else {
                toast.error("Could Not Send OTP")
            }
        }
        finally {
            dispatch(setLoading(false))
            toast.dismiss(toastId)
        }
    }
}

export function signUp(
    name,
    email,
    role,
    password,
    confirmPassword,
    otp,
    navigate
) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...")
        dispatch(setLoading(true))
        try {
            const response = await apiConnector("POST", SIGNUP_API, {
                name,
                email,
                role,
                password,
                confirmPassword,
                otp,
            })

            // console.log("SIGNUP API RESPONSE............", response)

            if (!response.data.success) {
                throw new Error(response.data.message)
            }
            toast.success("Signup Successful")
            navigate("/login")
        } catch (error) {
            console.log("SIGNUP API ERROR............", error)
            toast.error("Signup Failed")
            navigate("/signup")
        }
        dispatch(setLoading(false))
        toast.dismiss(toastId)
    }
}

export function login(email, password, navigate) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...")
        dispatch(setLoading(true))
        try {
            const response = await apiConnector("POST", LOGIN_API, {
                email,
                password,
            })
            console.log(response)
            // console.log("LOGIN API RESPONSE............", response)

            if (!response.data.success) {
                throw new Error(response.data.message)
            }
            const isVerified = response.data.isVerified;
            console.log("isVerified", isVerified)
            if(isVerified){
                console.log("isVerified", isVerified)
                dispatch(setIsVerified(true))
            }
            console.log('reached here')
            console.log(response.data.user)
            toast.success("Login Successful")
            dispatch(setToken(response.data.token))
            const userImage = `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.user.name}`
            dispatch(setUser({ ...response.data.user, userImage }))
            localStorage.setItem("token", JSON.stringify(response.data.token))
            localStorage.setItem("user", JSON.stringify(response.data.user));
            if(response.data.user.role == "StartUp"){
                navigate("/startup-dashboard")
            }
            else{
                navigate("/investor-dashboard")
            }
        } catch (error) {
            console.log("LOGIN API ERROR............", error)
            toast.error("Login Failed")
        }
        dispatch(setLoading(false))
        toast.dismiss(toastId)
    }
}

export function logout(navigate) {
    return (dispatch) => {
        dispatch(setToken(null))
        dispatch(setUser(null))
        // dispatch(resetCart())
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        localStorage.removeItem("isVerified")
        toast.success("Logged Out")
        navigate("/")
    }
}