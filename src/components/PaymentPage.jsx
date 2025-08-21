import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";

const REACT_APP_STRIPE_PUBLISHABLE_KEY = "pk_test_51QI9PjD8COTD4JqPiRoWmIYVR6V6Qq6URRGDNQ9R5Ghq5SUfKQOykRBjv8hsuZtLg09yCfLI3kzMS9bsgHueRcky00U4UTTpPl"

const PaymentPage = () => {
  const startupName = "Himalaya";
  const amount = 1000; // amount in INR

  const handlePayment = async () => {
    console.log("Stripe Key:", REACT_APP_STRIPE_PUBLISHABLE_KEY);
    if (!REACT_APP_STRIPE_PUBLISHABLE_KEY) {
      console.error("Stripe publishable key is missing!");
      return;
    }

    const stripe = await loadStripe(REACT_APP_STRIPE_PUBLISHABLE_KEY);

    const body = {
      amount: amount,
      currency: "usd",
      name: startupName,
    };

    try {
      const response = await axios.post(
        "http://localhost:8000/payment/create-payment-intent",
        body,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const session = response.data; // Get the session id
      const result = await stripe.redirectToCheckout({
        sessionId: session.id, // Use session.id, not paymentIntent.id
      });

      if (result.error) {
        console.error(result.error.message);
      }
    } catch (error) {
      console.error("Error creating payment intent:", error);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-100 to-purple-200 min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-3xl font-semibold text-blue-800 mb-4">
        Proceed to Pay
      </h1>
      <p className="text-lg text-gray-700 mb-4">Startup: {startupName}</p>
      <p className="text-lg text-gray-700 mb-8">Amount: ₹{amount}</p>

      <button
        onClick={handlePayment}
        className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        Proceed to Pay
      </button>
    </div>
  );
};

export default PaymentPage;
