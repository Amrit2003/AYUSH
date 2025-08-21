// // controllers/paymentController.js
// const Stripe = require("stripe");
// const Payment = require("../models/Payment");
// const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// exports.createPaymentIntent = async (req, res) => {
//   const { amount, currency = "usd", name } = req.body;

//   try {
//     // Create a Checkout session instead of a PaymentIntent
//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       line_items: [
//         {
//           price_data: {
//             currency: currency,
//             product_data: {
//               name: name,
//             },
//             unit_amount: amount * 100, // Convert amount to cents
//           },
//           quantity: 1,
//         },
//       ],
//       mode: "payment",
//       success_url:
//         "http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}",
//       cancel_url: "http://localhost:5173/cancel",
//     });

//     // Save payment details in the database
//     const payment = new Payment({
//       amount,
//       currency,
//       startupName: name,
//       sessionId: session.id, // Store sessionId
//       status: "pending",
//     });
//     await payment.save();

//     res.status(200).json({ id: session.id }); // Return the session ID
//   } catch (error) {
//     console.error("Error creating payment intent:", error);
//     res.status(500).json({ error: "Failed to create payment intent" });
//   }
// };
