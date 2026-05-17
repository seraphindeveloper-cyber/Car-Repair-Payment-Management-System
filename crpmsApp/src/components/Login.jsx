import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

function Login() {

  const [user_name, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleUsernameChange = (event) => {
    setUsername(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    setLoading(true);

    try {

      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_name,
          password,
        }),
      });

      const data = await res.json();

      if (data.success) {

        localStorage.setItem("user", JSON.stringify(data.user));

        navigate("/Home");

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.error(error);

      alert("Login failed");

    } finally {

      setLoading(false);

    }
  };

  return (

    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-slate-950
        via-gray-900
        to-black
        flex
        items-center
        justify-center
        px-4
        py-8
      "
    >

      {/* LOGIN CARD */}
      <div
        className="
          w-full
          max-w-5xl
          overflow-hidden
          rounded-3xl
          border
          border-slate-800
          bg-slate-900/90
          shadow-2xl
          backdrop-blur-lg
          grid
          grid-cols-1
          lg:grid-cols-2
        "
      >

        {/* LEFT SIDE */}
        <div
          className="
            hidden
            lg:flex
            flex-col
            justify-center
            p-12
            bg-gradient-to-br
            from-amber-500
            to-orange-600
            text-black
          "
        >

          <div
            className="
              w-20
              h-20
              rounded-full
              bg-black/20
              flex
              items-center
              justify-center
              text-4xl
              mb-6
            "
          >
            🚗
          </div>

          <h1 className="text-5xl font-black leading-tight mb-4">
            CRPMS
          </h1>

          <p className="text-lg font-semibold mb-6">
            Car Repair & Payment Management System
          </p>

          <div className="space-y-4 text-sm font-medium">

            <div className="flex items-center gap-3">
              <span>✔</span>
              <span>Manage cars professionally</span>
            </div>

            <div className="flex items-center gap-3">
              <span>✔</span>
              <span>Track services & repairs</span>
            </div>

            <div className="flex items-center gap-3">
              <span>✔</span>
              <span>Monitor payments and reports</span>
            </div>

            <div className="flex items-center gap-3">
              <span>✔</span>
              <span>Modern responsive dashboard</span>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div
          className="
            flex
            items-center
            justify-center
            p-6
            sm:p-10
            lg:p-14
          "
        >

          <form
            onSubmit={handleSubmit}
            className="
              w-full
              max-w-md
              flex
              flex-col
              gap-5
            "
          >

            {/* MOBILE LOGO */}
            <div className="flex flex-col items-center lg:hidden">

              <div
                className="
                  w-20
                  h-20
                  rounded-full
                  bg-amber-500
                  flex
                  items-center
                  justify-center
                  text-4xl
                  shadow-lg
                  mb-4
                "
              >
                🚗
              </div>

              <h1 className="text-3xl font-black text-white">
                CRPMS
              </h1>

              <p className="text-gray-400 text-sm mt-1 text-center">
                Car Repair & Payment Management System
              </p>

            </div>

            {/* HEADER */}
            <div>

              <h2 className="text-3xl font-black text-white mb-2">
                Welcome Back
              </h2>

              <p className="text-gray-400">
                Login to continue managing your system
              </p>

            </div>

            {/* USERNAME */}
            <div className="flex flex-col gap-2">

              <label className="text-sm font-semibold text-gray-300">
                Username
              </label>

              <input
                type="text"
                name="user_name"
                placeholder="Enter your username"
                onChange={handleUsernameChange}
                required
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-700
                  bg-slate-800
                  text-white
                  px-4
                  py-3
                  outline-none
                  transition
                  focus:border-amber-500
                  focus:ring-2
                  focus:ring-amber-500/30
                "
              />

            </div>

            {/* PASSWORD */}
            <div className="flex flex-col gap-2">

              <label className="text-sm font-semibold text-gray-300">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={handlePasswordChange}
                required
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-700
                  bg-slate-800
                  text-white
                  px-4
                  py-3
                  outline-none
                  transition
                  focus:border-amber-500
                  focus:ring-2
                  focus:ring-amber-500/30
                "
              />

            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                rounded-xl
                bg-amber-500
                hover:bg-amber-600
                text-black
                font-bold
                py-3
                transition
                shadow-lg
                disabled:opacity-70
              "
            >
              {loading ? "Signing In..." : "Login"}
            </button>

            {/* REGISTER */}
            <div
              className="
                text-center
                text-gray-400
                text-sm
                pt-2
              "
            >

              Don’t have an account?{" "}

              <Link
                to="/Registration"
                className="
                  text-amber-400
                  hover:text-amber-300
                  font-semibold
                "
              >
                Create Account
              </Link>

            </div>

          </form>

        </div>

      </div>

      <Outlet />

    </div>
  );
}

export default Login;