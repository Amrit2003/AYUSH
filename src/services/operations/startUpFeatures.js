import { toast } from "react-hot-toast";
import { startUpEndpoints } from "../apis";
import { apiConnector } from "../apiConnector";
import { doInvest } from "./investAPI";

const { INVEST_PAYMENT_API, COURSE_VERIFY_API } = startUpEndpoints;

function loadScript(src) {
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;

        script.onload = () => {
            resolve(true);
        }
        script.onerror = () => {
            resolve(false);
        }
        document.body.appendChild(script);
    })
}


export async function Invest(token, amount, userDetails, startupId, navigate, dispatch) {
    const toastId = toast.loading("Loading...");
    try {
        //load the script
        const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

        if (!res) {
            toast.error("RazorPay SDK failed to load");
            return;
        }

        //initiate the order
        const orderResponse = await apiConnector("POST", INVEST_PAYMENT_API,
            { amount, token },
            {
                Authorization: `Bearer ${token}`,
            })

        if (!orderResponse.data.success) {
            throw new Error(orderResponse.data.message);
        }
        // console.log("PRINTING orderResponse", orderResponse);
        //options
        const options = {
            key: import.meta.env.VITE_REACT_APP_RAZORPAY,
            currency: orderResponse.data.message.currency,
            amount: `${orderResponse.data.message.amount}`,
            order_id: orderResponse.data.message.id,
            name: "Ayush StartUp Portal",
            description: "Thank You for Investing",
            // image: rzpLogo,
            prefill: {
                name: `${userDetails.name}`,
                email: userDetails.email
            },
            handler: function (response) {
                //verifyPayment
                verifyPayment({ ...response }, startupId, amount, token, navigate, dispatch);
            }
        }
        //miss hogya tha 
        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
        paymentObject.on("payment.failed", function (response) {
            toast.error("oops, payment failed");
            // console.log(response.error);
        })

    }
    catch (error) {
        // console.log("PAYMENT API ERROR.....", error);
        toast.error("Could not make Payment");
    }
    toast.dismiss(toastId);
}


//verify payment
async function verifyPayment(bodyData, startupId, amount, token, navigate, dispatch) {
    const toastId = toast.loading("Verifying Payment....");
    try {
        const response = await apiConnector("POST", COURSE_VERIFY_API, bodyData, {
            Authorization: `Bearer ${token}`,
        })

        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        toast.success("Invested Successfully");
        const InvestResponse = await dispatch(doInvest(startupId, amount, token));
        // console.log("invest", InvestResponse);
        // navigate("/dashboard/enrolled-courses");
    }
    catch (error) {
        // console.log("PAYMENT VERIFY ERROR....", error);
        toast.error("Could not verify Payment");
    }
    toast.dismiss(toastId);
}