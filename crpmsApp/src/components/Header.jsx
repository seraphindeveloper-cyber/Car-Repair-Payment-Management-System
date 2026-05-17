import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Header() {

  const user = JSON.parse(localStorage.getItem("user"));

  const navigate = useNavigate();

  const [mobileMenu, setMobileMenu] = useState(false);

  // USER DROPDOWN
  const [profileOpen, setProfileOpen] = useState(false);

  const logout = () => {

    localStorage.removeItem("user");

    navigate("/login", { replace: true });

  };

  // ACTIVE MENU STYLE
  const menuClass = ({ isActive }) =>
    `
      px-4
      py-2
      rounded-xl
      font-medium
      text-lg
      transition-all
      duration-300
      ${isActive
      ? "bg-amber-500 text-black shadow-lg"
      : "text-gray-200 hover:bg-slate-800 hover:text-amber-400"
    }
    `;

  return (

    <header
      className="
        w-full
        bg-slate-800
        border-b
        border-slate-800
        text-white
        sticky
        top-0
        z-50
        shadow-xl
      "
    >

      <div className="w-full px-4 sm:px-6 lg:px-14 xl:px-5">

        {/* HEADER ROW */}
        <div className="flex items-center justify-between py-4">

          {/* LEFT - LOGO */}
          <div className="flex items-center gap-3">

            <div
              className="
                w-11
                h-11
                bg-amber-500
                rounded-full
                flex
                items-center
                justify-center
                text-xl
                font-bold
                text-black
                shadow-md
              "
            >
              🚗
            </div>

            <div className="leading-tight">

              <h1 className="text-xl font-black tracking-wide">
                CRPMS
              </h1>

              <p className="text-xs text-gray-400 hidden sm:block">
                Car Repair System
              </p>

            </div>

          </div>

          {/* CENTER - DESKTOP NAV */}
          <nav className="hidden lg:flex lg:text-3xl md:text-2xl text-3xl items-center gap-2">

            <NavLink to="/home" className={menuClass}>
              Dashboard
            </NavLink>

            <NavLink to="/cars" className={menuClass}>
              Cars
            </NavLink>

            <NavLink to="/services" className={menuClass}>
              Services
            </NavLink>

            <NavLink to="/bookservice" className={menuClass}>
              Book Service
            </NavLink>

            <NavLink to="/payment" className={menuClass}>
              Payment
            </NavLink>

            <NavLink to="/reports" className={menuClass}>
              Reports
            </NavLink>

          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 relative">

            {/* USER PROFILE */}
            <div className="relative hidden md:block">

              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="
                  flex
                  items-center
                  gap-3
                  bg-slate-900
                  hover:bg-slate-800
                  border
                  border-slate-800
                  px-3
                  py-2
                  rounded-xl
                  transition
                "
              >

                {/* AVATAR */}
                <div
                  className="
                    w-10
                    h-10
                    bg-amber-500
                    text-black
                    font-bold
                    rounded-full
                    flex
                    items-center
                    justify-center
                  "
                >
                  {user?.user_name?.charAt(0).toUpperCase()}
                </div>

                {/* USER NAME */}
                <div className="text-left">

                  <h3 className="text-sm font-semibold">
                    {user?.user_name}
                  </h3>

                  <p className="text-xs text-gray-400">
                    Administrator
                  </p>

                </div>

                {/* ARROW */}
                <span className="text-gray-400">
                  ▼
                </span>

              </button>

              {/* DROPDOWN */}
              {profileOpen && (

                <div
                  className="
                    absolute
                    right-0
                    mt-3
                    w-64
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-2xl
                    shadow-2xl
                    p-5
                    z-50
                  "
                >

                  {/* PROFILE INFO */}
                  <div className="flex items-center gap-4 mb-4">

                    <div
                      className="
                        w-14
                        h-14
                        bg-amber-500
                        rounded-full
                        flex
                        items-center
                        justify-center
                        text-black
                        font-bold
                        text-xl
                      "
                    >
                      {user?.user_name?.charAt(0).toUpperCase()}
                    </div>

                    <div>

                      <h2 className="font-bold text-lg">
                        {user?.user_name}
                      </h2>

                      <p className="text-sm text-gray-400">
                        System Administrator
                      </p>

                    </div>

                  </div>

                  {/* DIVIDER */}
                  <hr className="border-slate-700 mb-4" />

                  {/* LOGOUT */}
                  <button
                    onClick={logout}
                    className="
                      w-full
                      bg-red-600
                      hover:bg-red-700
                      py-3
                      rounded-xl
                      font-semibold
                      transition
                    "
                  >
                    Logout
                  </button>

                </div>

              )}

            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="
                lg:hidden
                bg-slate-800
                hover:bg-slate-700
                p-3
                rounded-xl
                transition
              "
            >
              ☰
            </button>

          </div>

        </div>

        {/* MOBILE MENU */}
        {mobileMenu && (

          <div
            className="
              lg:hidden
              flex
              flex-col
              gap-2
              pb-5
            "
          >

            <NavLink to="/home" className={menuClass}>
              Dashboard
            </NavLink>

            <NavLink to="/cars" className={menuClass}>
              Cars
            </NavLink>

            <NavLink to="/services" className={menuClass}>
              Services
            </NavLink>

            <NavLink to="/bookservice" className={menuClass}>
              Book Service
            </NavLink>

            <NavLink to="/payment" className={menuClass}>
              Payment
            </NavLink>

            <NavLink to="/reports" className={menuClass}>
              Reports
            </NavLink>

          </div>

        )}

      </div>

    </header>
  );
}

export default Header;