import React from "react";
import { Link } from "react-router-dom";

function Landing() {

  return (

    <div
      className="
        relative
        min-h-screen
        text-white
        overflow-hidden
      "
    >

      {/* FULL BACKGROUND IMAGE */}
      <div
        className="
          absolute
          inset-0
          bg-[url('car1.jpg')]
          bg-cover
          bg-center
          bg-no-repeat
        "
      ></div>

      {/* DARK OVERLAY */}
      <div
        className="
          absolute
          inset-0
          bg-black/50
          backdrop-blur-[2px]
        "
      ></div>

      {/* NAVBAR */}
      <nav
        className="
          relative
          z-20
          border-b
          border-white/10
          bg-black/30
          backdrop-blur-xl
          sticky
          top-0
        "
      >

        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            sm:px-6
            lg:px-8
            py-4
            flex
            items-center
            justify-between
          "
        >

          {/* LOGO */}
          <div className="flex items-center gap-3">

            <div
              className="
                w-12
                h-12
                rounded-full
                bg-amber-500
                flex
                items-center
                justify-center
                text-2xl
                shadow-lg
              "
            >
              🚗
            </div>

            <div>

              <h1
                className="
                  text-xl
                  sm:text-2xl
                  font-black
                  tracking-wide
                "
              >
                CRPMS
              </h1>

              <p className="text-xs text-gray-300">
                Car Repair Management System
              </p>

            </div>

          </div>

          {/* NAVIGATION */}
          <div className="flex items-center gap-3">

            <Link to="/login">

              <button
                className="
                  px-4
                  py-2
                  rounded-xl
                  border
                  border-white/20
                  hover:bg-white/10
                  transition
                  text-sm
                  sm:text-base
                "
              >
                Login
              </button>

            </Link>

            <Link to="/registration">

              <button
                className="
                  px-4
                  sm:px-5
                  py-2
                  rounded-xl
                  bg-amber-500
                  hover:bg-amber-600
                  text-black
                  font-bold
                  transition
                  shadow-lg
                  text-sm
                  sm:text-base
                "
              >
                Get Started
              </button>

            </Link>

          </div>

        </div>

      </nav>

      {/* HERO SECTION */}
      <section
        className="
          relative
          z-10
          min-h-screen
          flex
          items-center
          justify-center
          px-4
          py-10
        "
      >

        <div
          className="
            max-w-5xl
            text-center
          "
        >

          {/* TOP BADGE */}
          <div
            className="
              inline-flex
              items-center
              gap-2
              bg-white/10
              border
              border-white/20
              px-5
              py-2
              rounded-full
              text-sm
              text-amber-400
              backdrop-blur-lg
              mb-8
            "
          >
            🚘 Smart Digital Garage Platform
          </div>

          {/* TITLE */}
          <h1
            className="
              text-4xl
              sm:text-5xl
              lg:text-7xl
              font-black
              leading-tight
              mb-6
            "
          >
            Modern Car Repair &
            <span className="text-amber-400">
              {" "}Payment
            </span>
            <br />
            Management System
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              text-gray-300
              text-lg
              sm:text-xl
              leading-relaxed
              max-w-3xl
              mx-auto
              mb-10
            "
          >
            CRPMS helps garages and repair centers manage vehicle
            registration, repair services, payments, customer records,
            and smart reporting from one powerful dashboard.
          </p>

          {/* BUTTONS */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-center
              gap-4
              mb-14
            "
          >

            <Link to="/registration">

              <button
                className="
                  w-full
                  sm:w-auto
                  bg-amber-500
                  hover:bg-amber-600
                  text-black
                  font-bold
                  px-8
                  py-4
                  rounded-2xl
                  transition
                  shadow-2xl
                "
              >
                Start Managing →
              </button>

            </Link>

            <Link to="/login">

              <button
                className="
                  w-full
                  sm:w-auto
                  border
                  border-white/20
                  hover:bg-white/10
                  px-8
                  py-4
                  rounded-2xl
                  transition
                  font-semibold
                  backdrop-blur-lg
                "
              >
                Login to Dashboard
              </button>

            </Link>

          </div>

          {/* FEATURES */}
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-5
            "
          >

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-6
                hover:bg-white/15
                transition
              "
            >
              <h3 className="font-bold text-amber-400 mb-2">
                🚗 Vehicle Management
              </h3>

              <p className="text-sm text-gray-300">
                Register and manage customer vehicles professionally.
              </p>
            </div>

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-6
                hover:bg-white/15
                transition
              "
            >
              <h3 className="font-bold text-blue-400 mb-2">
                🔧 Service Booking
              </h3>

              <p className="text-sm text-gray-300">
                Book repair services and track repair progress.
              </p>
            </div>

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-6
                hover:bg-white/15
                transition
              "
            >
              <h3 className="font-bold text-green-400 mb-2">
                💳 Payment Tracking
              </h3>

              <p className="text-sm text-gray-300">
                Monitor invoices and financial transactions easily.
              </p>
            </div>

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-6
                hover:bg-white/15
                transition
              "
            >
              <h3 className="font-bold text-purple-400 mb-2">
                📊 Smart Reports
              </h3>

              <p className="text-sm text-gray-300">
                Generate reports and system analytics instantly.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer
        className="
          relative
          z-10
          border-t
          border-white/10
          bg-black/30
          backdrop-blur-xl
          py-6
          text-center
          text-sm
          text-gray-400
        "
      >
        © 2026 CRPMS — Car Repair & Payment Management System
      </footer>

    </div>
  );
}

export default Landing;