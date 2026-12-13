"use client";

import { useEffect, useRef } from "react";

// Razorpay's script turns this form into its Payment Button.
export default function RazorpayButton({ buttonId }: { buttonId: string }) {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form || form.querySelector("script")) return;
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/payment-button.js";
    script.async = true;
    script.setAttribute("data-payment_button_id", buttonId);
    form.appendChild(script);
  }, [buttonId]);

  return <form ref={formRef} />;
}
