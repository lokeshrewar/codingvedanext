"use client";

import React, { useEffect } from "react";
import { FaLock } from "react-icons/fa";
import { useRouter } from "next/navigation";

const Course = () => {
  const router = useRouter();

  const handlePayment = () => {
    // Check Razorpay is loaded
    if (typeof window === "undefined" || !window.Razorpay) {
      alert("Razorpay is not loaded. Please try again.");
      return;
    }

    const options = {
      key: "rzp_live_7vkw17RunFxN2d",
      amount: 49900, // ₹499 in paise
      currency: "INR",
      name: "codingveda",
      description: "Course Fee",

      // Next.js public folder image
      image: "/images/ms_excel.png",

      handler: function (response) {
        if (response.razorpay_payment_id) {
          localStorage.setItem("paymentSuccess", "true");

          router.push("/FullStackDashboard");
        }
      },

      prefill: {
        name: "lokesh kumar rewar",
        email: "lokeshrewar@gmail.com",
        contact: "95221133660",
      },

      theme: {
        color: "#3399cc",
      },
    };

    const rzp1 = new window.Razorpay(options);

    rzp1.open();
  };

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);

    // Check previous payment
    const hasPaid = localStorage.getItem("paymentSuccess");

    if (hasPaid === "true") {
      router.push("/FullStackDashboard");
    }
  }, [router]);

  return (
    <div className="container every_page_mg_top">
      <h2 className="text-center mt-5 mb-4">
        Our Courses
      </h2>

      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card">

            <img
              src="/images/full_stack_dev.png"
              className="card-img-top"
              alt="Full Stack Development"
            />

            <div className="card-body">

              <h6 className="card-title">
                Unlock Your Confidence with Full Stack Development!
              </h6>

              <ul>
                <li>One time course fee</li>

                <li>
                  Batch Mentor "Lokesh Rewar"
                </li>

                <li>
                  Practice based E-Notes will be provided
                  in order to enhance Development skills
                </li>
              </ul>

              <h6>
                <b>₹ 499 /-</b>
                <br />

                Price{" "}
                <strike>₹ 1999 /-</strike>
              </h6>

              <div
                style={{
                  justifyContent: "center",
                  display: "flex",
                }}
              >
                <button
                  onClick={handlePayment}
                  className="pay_now_btn"
                  type="button"
                >
                  <FaLock />
                  &nbsp;&nbsp;&nbsp;
                  Pay Now
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;