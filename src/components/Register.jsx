import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

const Register = ({ onRegisterSuccess, goToLogin }) => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
  if (form.email.length < 5 || form.password.length < 4) {
    return toast("Invalid input");
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (res.ok) {
      setForm({ email: "", password: "" }); // ✅ clear form
      toast("Registered successfully!");

      setTimeout(() => {
        goToLogin(); // ✅ switch screen
      }, 800);

    } else {
      toast(data.message || "Registration failed");
    }

  } catch (err) {
    toast("Server error");
  }
};
  return (
    <>
      <ToastContainer />

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-[350px]">
          <h2 className="text-2xl font-bold text-center mb-6 text-green-700">
            📝 Register
          </h2>

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-4 p-2 border rounded-lg"
          />

          <input
            name="password"
            type="password"
            value={form.password}
            placeholder="Password"
            onChange={handleChange}
            className="w-full mb-6 p-2 border rounded-lg"
          />

          <button
            onClick={handleRegister}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg"
          >
            Register
          </button>

          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <span
              onClick={goToLogin}
              className="text-green-600 cursor-pointer"
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;