import React, { Fragment, useContext, useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useHistory, useLocation } from "react-router-dom";
import "./style.css";

import { logout } from "./Action";
import { LayoutContext } from "../index";
import { isAdmin } from "../auth/fetchApi";

const Navber = (props) => {
  const history = useHistory();
  const location = useLocation();
  const dropdownRef = useRef(null);

  const { data, dispatch } = useContext(LayoutContext);
  const [userDropdown, setUserDropdown] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prevent background scroll when emergency panel is open
  useEffect(() => {
    if (showEmergencyModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showEmergencyModal]);

  const navberToggleOpen = () =>
    data.navberHamburger
      ? dispatch({ type: "hamburgerToggle", payload: false })
      : dispatch({ type: "hamburgerToggle", payload: true });

  const loginModalOpen = () =>
    data.loginSignupModal
      ? dispatch({ type: "loginSignupModalToggle", payload: false })
      : dispatch({ type: "loginSignupModalToggle", payload: true });

  const cartModalOpen = () =>
    data.cartModal
      ? dispatch({ type: "cartModalToggle", payload: false })
      : dispatch({ type: "cartModalToggle", payload: true });

  return (
    <Fragment>
      {/* Navber Section */}
      <nav className="fixed top-0 w-full z-40 bg-white bg-opacity-95 backdrop-blur-sm shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Desktop Left Menu */}
            <div className="hidden lg:flex items-center space-x-4">
              <span
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                  location.pathname === "/" ? "text-yellow-700 bg-yellow-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                onClick={(e) => history.push("/")}
              >
                View Organs
              </span>
              <span
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                  location.pathname === "/contact-us" ? "text-yellow-700 bg-yellow-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                onClick={(e) => history.push("/contact-us")}
              >
                Contact us
              </span>
              <span
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                  location.pathname === "/resource-center" ? "text-yellow-700 bg-yellow-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                onClick={(e) => history.push("/resource-center")}
              >
                Resource Center
              </span>
              <span
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                  location.pathname === "/compatibility-checker"
                    ? "text-yellow-700 bg-yellow-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                onClick={(e) => history.push("/compatibility-checker")}
              >
                Compatibility Checker
              </span>
              <span
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                  location.pathname === "/ai-assistant"
                    ? "text-yellow-700 bg-yellow-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                onClick={(e) => history.push("/ai-assistant")}
              >
                AI Assistant
              </span>
              <span
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                  location.pathname === "/become-a-donor" ? "text-yellow-700 bg-yellow-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                onClick={(e) => {
                  if (localStorage.getItem("jwt")) {
                    history.push("/become-a-donor");
                  } else {
                    loginModalOpen();
                  }
                }}
              >
                Become a Member
              </span>
            </div>

            {/* Mobile Menu Button & Logo */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={(e) => navberToggleOpen()}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={data.navberHamburger ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                  />
                </svg>
              </button>
              <span
                onClick={(e) => history.push("/")}
                className="ml-4 text-2xl font-bold text-yellow-800 tracking-tight cursor-pointer"
              >
                OrganEase
              </span>
            </div>

            {/* Desktop Center Logo */}
            <div
              onClick={(e) => history.push("/")}
              className="hidden lg:flex items-center justify-center cursor-pointer"
            >
              <span className="text-3xl font-extrabold text-yellow-800 tracking-tighter">
                OrganEase
              </span>
            </div>

            {/* Right Menu (Cart, User, Admin) */}
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Emergency Button */}
              <button
                onClick={() => setShowEmergencyModal(true)}
                className="hidden md:flex items-center px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-full hover:bg-red-700 transition-colors animate-pulse"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                EMERGENCY
              </button>

              {/*  Cart Button */}
              <div
                onClick={(e) => cartModalOpen()}
                className="relative p-2 rounded-full hover:bg-gray-100 cursor-pointer transition-colors duration-200"
                title="Cart"
              >
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {data.cartProduct !== null && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-yellow-700 rounded-full">
                    {data.cartProduct.length}
                  </span>
                )}
              </div>

              {/* User Dropdown / Login */}
              {localStorage.getItem("jwt") ? (
                <div className="relative" ref={dropdownRef}>
                  <div
                    onClick={() => setUserDropdown(!userDropdown)}
                    className={`flex items-center space-x-1 p-2 rounded-full hover:bg-gray-100 cursor-pointer transition-colors duration-200 ${
                      userDropdown ? "bg-gray-100" : ""
                    }`}
                  >
                    <svg
                      className="w-6 h-6 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  {/* Dropdown Menu */}
                  <div
                    className={`absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 transition-all duration-200 z-50 ${
                      userDropdown
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    {isAdmin() && (
                      <span
                        onClick={(e) => {
                          history.push("/admin/dashboard");
                          setUserDropdown(false);
                        }}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        Admin Dashboard
                      </span>
                    )}
                    <span
                      onClick={(e) => {
                        history.push("/user/profile");
                        setUserDropdown(false);
                      }}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      My Profile
                    </span>
                    <span
                      onClick={(e) => {
                        history.push("/user/orders");
                        setUserDropdown(false);
                      }}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      My Orders
                    </span>
                    <div className="border-t border-gray-100 my-1"></div>
                    <span
                      onClick={(e) => {
                        logout();
                        setUserDropdown(false);
                      }}
                      className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      Logout
                    </span>
                  </div>
                </div>
              ) : (
                <button
                  onClick={(e) => loginModalOpen()}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-yellow-700 hover:bg-yellow-800 focus:outline-none transition-all duration-200"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Sidebar (Hamburger Menu) */}
        <div
          className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
            data.navberHamburger ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <div
            className="absolute inset-0 bg-gray-600 bg-opacity-75"
            onClick={(e) => navberToggleOpen()}
          ></div>
          <div
            className={`fixed inset-y-0 left-0 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
              data.navberHamburger ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <span className="text-xl font-bold text-yellow-800">OrganEase</span>
                <button onClick={(e) => navberToggleOpen()} className="text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-4">
                <span
                  className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                  onClick={(e) => {
                    history.push("/");
                    navberToggleOpen();
                  }}
                >
                  View Organs
                </span>
                <span
                  className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                  onClick={(e) => {
                    history.push("/contact-us");
                    navberToggleOpen();
                  }}
                >
                  Contact us
                </span>
                <span
                  className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                  onClick={(e) => {
                    history.push("/resource-center");
                    navberToggleOpen();
                  }}
                >
                  Resource Center
                </span>
                <span
                  className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                  onClick={(e) => {
                    history.push("/compatibility-checker");
                    navberToggleOpen();
                  }}
                >
                  Compatibility Checker
                </span>
                <span
                  className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                  onClick={(e) => {
                    history.push("/ai-assistant");
                    navberToggleOpen();
                  }}
                >
                  AI Assistant
                </span>
                <span
                  className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                  onClick={(e) => {
                    if (localStorage.getItem("jwt")) {
                      history.push("/become-a-donor");
                      navberToggleOpen();
                    } else {
                      navberToggleOpen();
                      loginModalOpen();
                    }
                  }}
                >
                  Become a Member
                </span>

                <span
                  className="block px-4 py-2 text-base font-bold text-red-600 hover:bg-red-50 rounded-md cursor-pointer"
                  onClick={(e) => {
                    navberToggleOpen();
                    setShowEmergencyModal(true);
                  }}
                >
                  EMERGENCY HOTLINE
                </span>
                
                <div className="border-t border-gray-100 my-4"></div>
                
                {localStorage.getItem("jwt") ? (
                  <Fragment>
                    {isAdmin() && (
                      <span
                        className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                        onClick={(e) => {
                          history.push("/admin/dashboard");
                          navberToggleOpen();
                        }}
                      >
                        Admin Dashboard
                      </span>
                    )}
                    <span
                      className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                      onClick={(e) => {
                        history.push("/user/profile");
                        navberToggleOpen();
                      }}
                    >
                      My Profile
                    </span>
                    <span
                      className="block px-4 py-2 text-base font-medium text-gray-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                      onClick={(e) => {
                        history.push("/user/orders");
                        navberToggleOpen();
                      }}
                    >
                      My Orders
                    </span>
                    <span
                      className="block px-4 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-md cursor-pointer"
                      onClick={(e) => {
                        logout();
                        navberToggleOpen();
                      }}
                    >
                      Logout
                    </span>
                  </Fragment>
                ) : (
                  <span
                    className="block px-4 py-2 text-base font-medium text-yellow-700 hover:bg-yellow-50 rounded-md cursor-pointer"
                    onClick={(e) => {
                      navberToggleOpen();
                      loginModalOpen();
                    }}
                  >
                    Login / Register
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Emergency Hotline Slide-in Panel - Rendered via Portal for absolute top-level stacking */}
      {createPortal(
        <div className={`fixed inset-0 z-[100000] transition-all duration-500 ${showEmergencyModal ? "visible" : "invisible"}`}>
          {/* Backdrop */}
          <div 
            className={`absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm transition-opacity duration-500 ${showEmergencyModal ? "opacity-100" : "opacity-0"}`}
            onClick={() => setShowEmergencyModal(false)}
          ></div>
          
          {/* Panel */}
          <div className={`absolute top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl transform transition-transform duration-500 ease-in-out ${showEmergencyModal ? "translate-x-0" : "translate-x-full"}`}>
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="bg-red-600 p-6 text-white shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold flex items-center tracking-tight">
                    <svg className="w-6 h-6 mr-2 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    EMERGENCY SUPPORT
                  </h3>
                  <button 
                    onClick={() => setShowEmergencyModal(false)}
                    className="p-2 rounded-full hover:bg-red-700 transition-colors focus:outline-none"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-red-100 text-sm font-medium">24/7 Urgent Transplant Coordination</p>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                  <p className="text-gray-700 text-sm leading-relaxed font-medium">
                    If you are facing a critical situation regarding organ availability or need immediate transplant assistance, please use the contacts below.
                  </p>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Direct Contact</h4>
                  
                  <a href="tel:1800674264357" className="flex items-center p-5 bg-white rounded-2xl border-2 border-gray-100 hover:border-red-500 transition-all group shadow-sm hover:shadow-md">
                    <div className="bg-red-600 p-3 rounded-xl text-white mr-4 shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-1">National Hotline</p>
                      <p className="text-lg font-black text-gray-900 leading-none">1-800-ORGAN-HELP</p>
                    </div>
                  </a>

                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex items-center p-5 bg-white rounded-2xl border-2 border-gray-100 hover:border-green-500 transition-all group shadow-sm hover:shadow-md">
                    <div className="bg-green-500 p-3 rounded-xl text-white mr-4 shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.393 0 12.031c0 2.122.544 4.194 1.583 6.048L0 24l6.104-1.602a11.822 11.822 0 005.94 1.595h.005c6.635 0 12.033-5.393 12.036-12.032a11.782 11.882 0 00-3.48-8.504z"/></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-green-600 uppercase tracking-wider mb-1">WhatsApp</p>
                      <p className="text-lg font-black text-gray-900 leading-none">Chat with Support</p>
                    </div>
                  </a>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Location Services</h4>
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600 mt-1 shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Nearby Hospitals</p>
                      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">Finding nearest transplant centers based on your current location...</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-gray-100 bg-gray-50">
                <div className="flex items-center justify-center space-x-2 text-red-600 mb-2">
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest">Live Emergency Monitoring</span>
                </div>
                <p className="text-[10px] text-gray-400 text-center uppercase tracking-tighter">
                  Emergency Use Only • Available 24/7/365
                </p>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </Fragment>
  );
};

export default Navber;
