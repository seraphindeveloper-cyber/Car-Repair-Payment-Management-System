import React, { useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Registration() {

  const [user_name, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleUsername = (event) => {
    setUsername(event.target.value);
  };

  const handlePassword = (event) => {
    setPassword(event.target.value);
  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    // SIMPLE VALIDATION
    if (user_name.length < 3) {
      alert("Username must contain at least 3 characters");
      return;
    }

    if (password.length < 4) {
      alert("Password must contain at least 4 characters");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:3000/Registration",
        {
          user_name,
          password,
        }
      );

      if (res.data) {

        alert("Registration successful 🚗");

        navigate("/Home");

      }

    } catch (error) {

      console.error(error);

      alert("Username already exists");

    }

  };

  return (

    <>
      <div
        className="
          min-h-screen
          bg-gradient-to-br
          from-gray-950
          via-gray-900
          to-black
          flex
          items-center
          justify-center
          px-4
          py-10
        "
      >

        {/* MAIN CARD */}
        <div
          className="
            w-full
            max-w-5xl
            grid
            grid-cols-1
            lg:grid-cols-2
            bg-gray-900
            border
            border-gray-800
            rounded-3xl
            overflow-hidden
            shadow-2xl
          "
        >

          {/* LEFT SIDE */}
          <div
            className="
              hidden
              lg:flex
              flex-col
              justify-center
              bg-gradient-to-br
              from-amber-700
              to-amber-900
              p-10
              text-black
            "
          >

            <div className="mb-8">

              <div
                className="
                  w-20
                  h-20
                  rounded-full
                  bg-black
                  text-white
                  flex
                  items-center
                  justify-center
                  text-4xl
                  shadow-xl
                "
              >
                🚗
              </div>

            </div>

            <h1 className="text-5xl font-black leading-tight mb-5">
              CRPMS
            </h1>

            <p className="text-lg font-semibold mb-8">
              Car Repair & Payment Management System
            </p>

            <div className="space-y-4 text-sm font-medium">

              <div className="bg-black/10 rounded-xl p-4">
                ✔ Manage Cars Efficiently
              </div>

              <div className="bg-black/10 rounded-xl p-4">
                ✔ Track Services & Repairs
              </div>

              <div className="bg-black/10 rounded-xl p-4">
                ✔ Monitor Payments & Reports
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div
            className="
              p-6
              sm:p-10
              flex
              flex-col
              justify-center
            "
          >

            {/* MOBILE LOGO */}
            <div className="lg:hidden flex justify-center mb-6">

              <div
                className="
                  w-16
                  h-16
                  rounded-full
                  bg-amber-500
                  flex
                  items-center
                  justify-center
                  text-3xl
                "
              >
                🚗
              </div>

            </div>

            <h2
              className="
                text-3xl
                sm:text-4xl
                font-black
                text-white
                text-center
                mb-2
              "
            >
              Create Account
            </h2>

            <p
              className="
                text-gray-400
                text-center
                mb-8
              "
            >
              Register to access the CRPMS dashboard
            </p>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* USERNAME */}
              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    text-gray-300
                    mb-2
                  "
                >
                  Username
                </label>

                <input
                  onChange={handleUsername}
                  type="text"
                  name="user_name"
                  required
                  placeholder="Enter username"
                  className="
                    w-full
                    bg-gray-800
                    border
                    border-gray-700
                    text-white
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                    focus:ring-2
                    focus:ring-amber-500
                    transition
                  "
                />

              </div>

              {/* PASSWORD */}
              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    text-gray-300
                    mb-2
                  "
                >
                  Password
                </label>

                <input
                  onChange={handlePassword}
                  type="password"
                  name="password"
                  required
                  placeholder="Enter password"
                  className="
                    w-full
                    bg-gray-800
                    border
                    border-gray-700
                    text-white
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                    focus:ring-2
                    focus:ring-amber-500
                    transition
                  "
                />

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="
                  w-full
                  bg-amber-500
                  hover:bg-amber-600
                  text-black
                  font-bold
                  py-3
                  rounded-xl
                  transition
                  shadow-lg
                "
              >
                Register Account
              </button>

            </form>

            {/* LOGIN LINK */}
            <div
              className="
                mt-6
                text-center
                text-gray-400
              "
            >

              Already have an account?

              <Link
                to="/Login"
                className="
                  ml-2
                  text-amber-400
                  hover:text-amber-300
                  font-semibold
                "
              >
                Login
              </Link>

              <Outlet />

            </div>

          </div>

        </div>

      </div>
    </>

  );
}

export default Registration;