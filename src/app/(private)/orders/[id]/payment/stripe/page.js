"use client";

import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import config from "@/config/config";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { confirmOrder, payViaStripe } from "@/api/private/orders";
import { ORDERS_ROUTE } from "@/constants/routes";
import { toast } from "react-toastify";
import { useState } from "react";
import Spinner from "@/components/Spinner";

const getErrorMessage = (error) =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  error?.message ||
  "Payment could not be completed. Please try again.";

function CheckoutForm() {
  const [loading, setLoading] = useState(false);
  const [cardComplete, setCardComplete] = useState(false);

  const params = useParams();

  const orderId = params.id;

  const stripe = useStripe();
  const elements = useElements();

  const router = useRouter();

  async function initStripePayment() {
    if (!stripe || !elements) {
      toast.error("Payment form is still loading. Please try again.");
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card || !cardComplete) {
      toast.error("Enter valid card details to continue.");
      return;
    }

    setLoading(true);

    try {
      const response = await payViaStripe(orderId);
      const clientSecret =
        response?.data?.client_secret ??
        response?.data?.clientSecret ??
        response?.data?.data?.client_secret ??
        response?.data?.data?.clientSecret ??
        response?.data?.paymentIntent?.client_secret ??
        response?.data?.paymentIntent?.clientSecret;

      if (!clientSecret) {
        throw new Error("The server did not return a Stripe payment secret.");
      }

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
        },
      });

      if (result.error) {
        throw new Error(result.error.message || "Your card was declined.");
      }

      if (result.paymentIntent?.status === "succeeded") {
        await confirmOrder(orderId, { status: "SUCCESS" });
        toast.success("Order confirmed");
        router.replace(ORDERS_ROUTE);
      } else {
        throw new Error(
          `Payment was not completed (status: ${result.paymentIntent?.status || "unknown"}).`,
        );
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container mx-auto px-4 py-24">
      <div className="flex flex-col gap-4 max-w-xl mx-auto p-8 rounded-lg shadow-md">
        <Image
          src="/assets/images/stripe.svg"
          alt="Stripe Logo"
          width={200}
          height={100}
          className="mx-auto mb-4"
        />
        <div className="border border-gray-300 p-4 rounded-md">
          <CardElement
            onChange={(event) => setCardComplete(event.complete && !event.error)}
            options={{
              hidePostalCode: true,
              style: {
                base: {
                  fontSize: "16px",
                  color: "#1f2937",
                  "::placeholder": { color: "#9ca3af" },
                },
                invalid: { color: "#dc2626" },
              },
            }}
          />
        </div>
        <button
          onClick={initStripePayment}
          type="button"
          disabled={loading || !stripe || !cardComplete}
          className="flex gap-2 items-center justify-center w-full bg-primary text-white py-2 rounded-md disabled:cursor-not-allowed disabled:opacity-50"
        >
          Submit {loading && <Spinner className="w-6 h-6 fill-primary" />}
        </button>
      </div>
    </section>
  );
}

const StripePaymentPage = () => {
  if (!config.stripeKey) {
    return (
      <p className="container mx-auto px-4 py-24 text-center">
        Card payments are not configured. Please contact the store.
      </p>
    );
  }

  const stripePromise = loadStripe(config.stripeKey);

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
};

export default StripePaymentPage;
