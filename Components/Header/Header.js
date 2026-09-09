"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { auth } from "@/Components/Sign/firebase";
import { FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";

const Header = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const dropdownRef = useRef(null);
  const sidebarRef = useRef(null);

  // -----------------------------
  // Toggle Dropdown
  // -----------------------------
  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  // -----------------------------
  // Close Menu
  // -----------------------------
  const closeMenu = () => {
    setIsNavbarOpen(false);
    setDropdownOpen(false);
  };

  // -----------------------------
  // Close Dropdown & Sidebar
  // Outside Click
  // -----------------------------
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close user dropdown
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }

      // Close mobile sidebar
      if (
        isNavbarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setIsNavbarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isNavbarOpen]);

  // -----------------------------
  // Firebase Authentication
  // -----------------------------
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setIsLoggedIn(true);
        setUser(currentUser);
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // -----------------------------
  // Logout
  // -----------------------------
  const handleLogout = async () => {
    try {
      await auth.signOut();

      setIsLoggedIn(false);
      setUser(null);
      setDropdownOpen(false);
      setIsNavbarOpen(false);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <>
      {/* =========================================
          MAIN HEADER
      ========================================== */}
      <div className="container-fluid header">
        <div className="row align-items-center">

          {/* LOGO */}
          <div className="col-6 col-md-3">
            <Link href="/" onClick={closeMenu}>
              <img
                src="/images/codingveda2.png"
                width="180"
                alt="CodingVeda Logo"
              />
            </Link>
          </div>

          {/* =====================================
              DESKTOP MENU
          ====================================== */}
          <div className="col-md-7 desktop-menu">

            <Link href="/#tutorials">
              <button className="Subheader_btn_type_one">
                TUTORIALS
              </button>
            </Link>

            <Link href="/Course">
              <button className="Subheader_btn_type_two">
                PRIME
              </button>
            </Link>

            <Link href="/Howto">
              <button className="Subheader_btn_type_one">
                HOWTO
              </button>
            </Link>

            <Link href="/ExerciseTest">
              <button className="Subheader_btn_type_two exercise_btn">
                EXERCISE TEST
              </button>
            </Link>

            <Link href="/Tools">
              <button className="Subheader_btn_type_one tools_btn">
                TOOLS
              </button>
            </Link>

            <Link href="/PayNow">
              <button className="Subheader_btn_type_two tools_btn">
                PayNow
              </button>
            </Link>

            {/* =================================
                LOGIN / USER
            ================================== */}

            {!isLoggedIn ? (
              <Link
                href="/signin"
                className="sign-in"
              >
                Sign In
              </Link>
            ) : (
              <div
                ref={dropdownRef}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  position: "relative",
                }}
              >

                {/* USER AVATAR */}
                <img
                  src={
                    user?.photoURL ||
                    "/images/default-user.png"
                  }
                  alt="User Avatar"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    marginTop: "8px",
                    cursor: "pointer",
                    objectFit: "cover",
                  }}
                  onClick={toggleDropdown}
                />

                {/* USER DROPDOWN */}
                {dropdownOpen && (
                  <div className="dropdown-menus">

                    <div className="row">

                      <img
                        src={
                          user?.photoURL ||
                          "/images/default-user.png"
                        }
                        alt="User Avatar"
                        style={{
                          width: "90px",
                          height: "90px",
                          borderRadius: "50%",
                          objectFit: "cover",
                        }}
                      />

                      <div className="col">
                        <h6>
                          {user?.displayName || "User"}
                        </h6>

                        <h6>
                          {user?.email || ""}
                        </h6>
                      </div>

                    </div>

                    <button
                      onClick={handleLogout}
                      className="sign-out"
                    >
                      Log Out
                    </button>

                  </div>
                )}
              </div>
            )}
          </div>

          {/* =====================================
              MOBILE MENU ICON
          ====================================== */}
          <div className="col-6 mobile-menu-icon">

            <button
              type="button"
              onClick={() =>
                setIsNavbarOpen((prev) => !prev)
              }
              className="mobile-menu-toggle"
              aria-label={
                isNavbarOpen
                  ? "Close menu"
                  : "Open menu"
              }
            >
              {isNavbarOpen ? (
                <FaTimes style={{fontSize:"28px"}}/>
              ) : (
                <FaBars style={{fontSize:"28px"}}/> 
              )}
            </button>

          </div>

        </div>
      </div>

      {/* =========================================
          MOBILE SLIDE MENU
      ========================================== */}

      <div
        ref={sidebarRef}
        className={`mobile-menu ${
          isNavbarOpen ? "open" : ""
        }`}
      >

        <Link
          href="/#tutorials"
          onClick={closeMenu}
        >
          Tutorials
        </Link>

        <Link
          href="/Course"
          onClick={closeMenu}
        >
          Prime
        </Link>

        <Link
          href="/Howto"
          onClick={closeMenu}
        >
          How To
        </Link>

        <Link
          href="/ExerciseTest"
          onClick={closeMenu}
        >
          Exercise Test
        </Link>

        <Link
          href="/Tools"
          onClick={closeMenu}
        >
          Tools
        </Link>

        {/* LOGIN / LOGOUT */}

        {!isLoggedIn ? (
          <Link
            href="/signin"
            onClick={closeMenu}
          >
            Sign In
          </Link>
        ) : (
          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}

      </div>
    </>
  );
};

export default Header;