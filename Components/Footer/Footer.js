"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { FaFacebook, FaGooglePlus, FaGooglePlusG, FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";

const Footer = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <footer className="page-footer font-small mdb-color">
      <div className="container-fluid text-center text-md-left footer">

        <div className="row text-center text-md-left mt-3 pb-3">

          {/* Logo & About */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">

            <Link href="/" className="navbar-brand">
              <img
                src="/images/codingveda2.png"
                width="250"
                alt="CodingVeda Logo"
              />
            </Link>

            <p style={{ textAlign: "justify" }}>
              Hi, I have written and developed this site so that students may
              learn computer science related technologies easily. I'm committed
              to provide easy and in-depth tutorials on various technologies.
              No one is perfect in this world and nothing is eternally best.
              But we can try to be better. I hope it will help you a lot.
              - Lokesh Rewar
            </p>

          </div>

          <hr className="w-100 clearfix d-md-none" />

          {/* Courses */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">

            <h6 className="text-uppercase mb-4 font-weight-bold">
              Courses
            </h6>

            <p>
              <Link
                href="/C/6522f7404e8e5aa51d50935f"
                className="remove_underline text-dark"
              >
                C
              </Link>
            </p>

            <p>
              <Link
                href="/CPlus/6522f8274e8e5aa51d50936a"
                className="remove_underline text-dark"
              >
                C++
              </Link>
            </p>

            <p>
              <Link
                href="/html/6532c3fb4c9e8091963ed079"
                className="remove_underline text-dark"
              >
                HTML
              </Link>
            </p>

            <p>
              <Link
                href="/javascript/6532c3f64c9e8091963ed078"
                className="remove_underline text-dark"
              >
                Javascript
              </Link>
            </p>

            <p>
              <Link
                href="/python/665dde769a80c3145bf9d1f5"
                className="remove_underline text-dark"
              >
                PYTHON
              </Link>
            </p>

            <p>
              <Link
                href="/computer/6532c3f14c9e8091963ed077"
                className="remove_underline text-dark"
              >
                Computer
              </Link>
            </p>

            <p>
              <Link
                href="/RemoveBg"
                className="remove_underline text-dark"
              >
                RemoveBg
              </Link>
            </p>

          </div>

          <hr className="w-100 clearfix d-md-none" />

          {/* About Us */}
          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">

            <h6 className="text-uppercase mb-4 font-weight-bold">
              About Us
            </h6>

            <p>
              <Link href="/blogs" className="remove_underline text-dark">
                Blogs
              </Link>
            </p>

            <p>
              <Link href="/Course" className="remove_underline text-dark">
                Courses
              </Link>
            </p>

            <p>
              <Link href="/about-us" className="remove_underline text-dark">
                About us
              </Link>
            </p>

            <p>
              <Link href="/privacy-policy" className="remove_underline text-dark">
                Privacy & Policy
              </Link>
            </p>

            <p>
              <Link
                href="/terms-and-condition"
                className="remove_underline text-dark"
              >
                Terms & conditions
              </Link>
            </p>

          </div>

          <hr className="w-100 clearfix d-md-none" />

          {/* Contact */}
          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">

            <h6 className="text-uppercase mb-4 font-weight-bold">
              Contact
            </h6>

            <p>
              <i
                className="fa fa-home"
                style={{ fontSize: "22px" }}
              ></i>{" "}
              Sikar, Rajasthan, India
            </p>

            <p>
              <i className="fa fa-envelope"></i>{" "}
              codingveda.com@gmail.com
            </p>

            <p>
              <i className="fa fa-phone"></i>{" "}
              +91 952 113 3660
            </p>

          </div>

        </div>

        <hr />

        {/* Footer Bottom */}
        <div className="row d-flex align-items-center footerdown">

          <div className="col-md-7 col-lg-8">

            <p className="text-center text-md-left">
              © Copyright CodingVeda 2025. All rights reserved.
            </p>

          </div>

          <div className="col-md-5 col-lg-4 ml-lg-0 mt-3">

            <div className="text-center text-md-right">

              <ul className="list-unstyled list-inline">

                {/* Facebook */}
                <li className="list-inline-item">
                  <a
                    className="btn-floating btn-sm rgba-white-slight mx-1"
                    href="https://www.facebook.com/lokesh.rewar"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaFacebookF className="footerdown"/>
                  </a>
                </li>

                {/* Twitter */}
                <li className="list-inline-item">
                  <a
                    className="btn-floating btn-sm rgba-white-slight mx-1"
                    href="https://twitter.com/LokeshRewar"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaTwitter className="footerdown"/>
                  </a>
                </li>

                {/* Instagram */}
                <li className="list-inline-item">
                  <a
                    className="btn-floating btn-sm rgba-white-slight mx-1"
                    href="https://www.instagram.com/lokesh_rewar/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaInstagram className="footerdown"/>
                  </a>
                </li>

                {/* Website */}
                <li className="list-inline-item">
                  <a
                    className="btn-floating btn-sm rgba-white-slight mx-1"
                    href="https://www.codingveda.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGooglePlusG className="footerdown"/>
                  </a>
                </li>

                {/* LinkedIn */}
                <li className="list-inline-item">
                  <a
                    className="btn-floating btn-sm rgba-white-slight mx-1"
                    href="https://www.linkedin.com/in/lokesh-rewar-377b73141/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin className="footerdown"/>
                  </a>
                </li>

                {/* YouTube */}
                <li className="list-inline-item">
                  <a
                    className="btn-floating btn-sm rgba-white-slight mx-1"
                    href="https://www.youtube.com/futureexam1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                   <FaYoutube className="footerdown"/>
                  </a>
                </li>

              </ul>

            </div>

          </div>

        </div>

      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919521133660"
        className="chat-icon"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="chat_icon_image" />
      </a>

    </footer>
  );
};

export default Footer;