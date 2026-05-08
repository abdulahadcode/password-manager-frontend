import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { AiFillAppstore } from "react-icons/ai";
import { IoCopy } from "react-icons/io5";
import Register from './register';
import { IoLockClosed } from "react-icons/io5";


import { RiDeleteBin6Line } from "react-icons/ri";

import { FaEdit } from "react-icons/fa";

import 'react-toastify/dist/ReactToastify.css';

const Manager = ({ isLoggedIn, setIsLoggedIn }) => {
  const ref = useRef()
  const passwordRef = useRef()
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])
  const [authMode, setAuthMode] = useState("login"); // login | register


  const fetchPasswords = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/passwords", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`
        }
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("SERVER ERROR:", text);
        return;
      }

      const data = await res.json();

      if (Array.isArray(data)) {
        setPasswordArray(data);
      } else {
        console.error("API error:", data);
      }

    } catch (err) {
      console.error("Error fetching passwords:", err);
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = sessionStorage.getItem("token");

      if (!token) {
        setIsLoggedIn(false);
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (!res.ok) {
          throw new Error("Invalid token");
        }

        setIsLoggedIn(true);

      } catch (err) {
        console.log("Auth failed:", err);
        sessionStorage.removeItem("token");
        setIsLoggedIn(false);
      }
    };

    checkAuth();
  }, []);
  const copyText = (text) => {
    toast('Copied to clipboard!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text)
  }



  const showPassword = () => {
    passwordRef.current.type = "text"
    if (ref.current.src.includes("icons/eyecross.png")) {
      ref.current.src = "icons/eye.png"
      passwordRef.current.type = "password"
    }
    else {
      passwordRef.current.type = "text"
      ref.current.src = "icons/eyecross.png"
    }

  }

  const savePassword = async () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
      try {
        if (editId) {
          // UPDATE existing password
          await fetch(`http://localhost:5000/api/passwords/${editId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${sessionStorage.getItem("token")}`
            },
            body: JSON.stringify(form)
          });
          setEditId(null); // reset edit mode
        } else {
          // CREATE new password
          await fetch("http://localhost:5000/api/passwords", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${sessionStorage.getItem("token")}`
            },
            body: JSON.stringify(form)
          });
        }

        // Refresh list after save/update
        await fetchPasswords();

        // Reset form
        setform({ site: "", username: "", password: "" });
        toast("Password saved!");
      } catch (err) {
        toast("Error saving password!");
      }
    } else {
      toast("Error: Password not saved!");
    }
  };




  const deletePassword = async (id) => {
    let c = confirm("Do you really want to delete this password?");
    if (c) {
      try {
        await fetch(`http://localhost:5000/api/passwords/${id}`, {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${sessionStorage.getItem("token")}`
          }
        });
        setPasswordArray(passwordArray.filter(item => item._id !== id));
        toast("Password Deleted!");
      } catch (err) {
        toast("Error deleting password!");
      }
    }
  };

  const [editId, setEditId] = useState(null);
  const editPassword = (id) => {
    const passToEdit = passwordArray.find(item => item._id === id);
    setform(passToEdit);
    // setPasswordArray(passwordArray.filter(item => item._id !== id));
    setEditId(id);
  };



  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }


  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };
  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginForm) // correct state
      });

      const data = await res.json();


      if (res.ok && data.token) {
        sessionStorage.setItem("token", data.token);
        setIsLoggedIn(true);
        toast("Login successful!");
      } else {
        toast(data.message || "Login failed");
      }

    } catch (err) {
      console.error(err);
      toast("Error logging in!");
    }
  };
  useEffect(() => {
    if (isLoggedIn) {
      fetchPasswords();
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {

    if (authMode === "register") {
      return (

        <Register
          onRegisterSuccess={() => setIsLoggedIn(true)}
          goToLogin={() => setAuthMode("login")}
        />
      );
    }

    // ✅ DEFAULT → LOGIN
    return (
      <>
        <ToastContainer />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300">
          <div className="bg-white shadow-xl rounded-2xl p-8 w-[350px]">

            <h2 className="text-2xl font-bold text-center mb-6 text-green-700">
              🔐 Login
            </h2>

            <input
              name="email"
              placeholder="Email"
              value={loginForm.email}
              onChange={handleLoginChange}
              className="w-full mb-4 p-2 border rounded-lg"
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={handleLoginChange}
              className="w-full mb-6 p-2 border rounded-lg"
            />

            <button
              onClick={handleLogin}
              className="w-full bg-green-500 text-white py-2 rounded-lg"
            >
              Login
            </button>

            <p className="text-sm text-center mt-4">
              Don’t have an account?{" "}
              <span
                onClick={() => setAuthMode("register")}
                className="text-green-600 cursor-pointer"
              >
                Register
              </span>
            </p>

          </div>
        </div>
      </>
    );
  }
  return (
    <>
      <ToastContainer />

      <div className="p-3 md:mycontainer min-h-[88.2vh] relative z-10">

        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="relative">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 4L8 14V30C8 46 20 58 32 62C44 58 56 46 56 30V14L32 4Z" fill="#22c55e" stroke="#166534" strokeWidth="2" />
                <path d="M32 8L12 16V30C12 44 22 54 32 58C42 54 52 44 52 30V16L32 8Z" fill="#86efac" stroke="#166534" strokeWidth="1.5" />
                <circle cx="32" cy="34" r="6" fill="#166534" />
                <rect x="30" y="34" width="4" height="8" fill="#166534" />
              </svg>
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 12C12 14.21 13.79 16 16 16C18.21 16 20 14.21 20 12C20 9.79 18.21 8 16 8C13.79 8 12 9.79 12 12Z" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
                  <path d="M6 12L2 16M2 8L6 12" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            <span className="text-green-600">Pass</span>
            <span className="text-gray-800">Lock</span>
            <span className="text-green-500 text-2xl align-top ml-1">🔒</span>
          </h1>
          <p className="text-green-700 text-md mt-2 font-medium">
            Lock your passwords, keep them safe
          </p>


        </div>
        {/* FORM – unchanged */}
        <div className="flex flex-col p-4 text-black gap-8 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="rounded-full border border-green-500 w-full p-4 py-1"
            type="text"
            name="site"
          />
          <div className="flex flex-col md:flex-row w-full justify-between gap-8">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="text"
              name="username"
            />
            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 w-full p-4 py-1"
                type="password"
                name="password"
              />
              <span
                className="absolute right-[3px] top-[4px] cursor-pointer"
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  className="p-1"
                  width={26}
                  src="icons/eye.png"
                  alt="eye"
                />
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="flex justify-center items-center gap-2 bg-green-500 hover:shadow-lg rounded-full px-8 py-2 w-fit border border-green-900"
          >
            <AiFillAppstore size={25} />
            <b className="text-lg">Save</b>
          </button>
        </div>

        {/* PASSWORD LIST – FULLY RESPONSIVE (horizontal scroll on mobile) */}
        <div className="passwords w-full max-w-6xl mx-auto px-2 overflow-x-auto">
          <h2 className="font-bold text-2xl py-4 my-2">Your Passwords</h2>
          {passwordArray.length === 0 && <div>No passwords to show</div>}
          {passwordArray.length !== 0 && (
            <div className="min-w-[600px] md:min-w-full">
              <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                <thead className="bg-[#ebb65c] text-black">
                  <tr>
                    <th className="py-2 w-1/3">Site</th>
                    <th className="py-2 w-1/4">Username</th>
                    <th className="py-2 w-1/4">Password</th>
                    <th className="py-2 w-1/4">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-[#dec190]">
                  {passwordArray.map((item, index) => (
                    <tr key={index}>
                      <td className="py-2 px-4 max-w-[200px] border border-white">
                        <div className="flex items-center justify-between gap-2">
                          <a
                            href={
                              item.site.startsWith("http")
                                ? item.site
                                : `https://${item.site}.com`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block truncate text-blue-600 underline"
                            title={item.site}   // ✅ shows full link on hover
                          >
                            {item.site}
                          </a>
                          <div
                            className="cursor-pointer"
                            onClick={() => copyText(item.site)}
                          >
                            <IoCopy />
                          </div>
                        </div>
                      </td>


                      <td className="px-8 border truncate max-w-[100px] border-white text-left">
                        <div className="flex items-center justify-between gap-2">
                          <span>{item.username}</span>
                          <div
                            className="cursor-pointer"
                            onClick={() => copyText(item.username)}
                          >
                            <IoCopy />
                          </div>
                        </div>
                      </td>

                      <td className="py-2 px-8 border truncate max-w-[100px] border-white ">
                        <div className="flex items-center justify-between gap-2">
                          <span>{"*".repeat(item.password?.length)}</span>
                          <div
                            className="cursor-pointer"
                            onClick={() => copyText(item.password)}
                          >
                            <IoCopy />
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-2 border border-white text-center w-[100px]">
                        <div className="flex justify-center gap-5">
                          <span
                            className="cursor-pointer"
                            onClick={() => editPassword(item._id)}
                          >
                            <FaEdit size={20} />
                          </span>
                          <span
                            className="cursor-pointer"
                            onClick={() => deletePassword(item._id)}
                          >
                            <RiDeleteBin6Line size={20} />
                          </span>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );

}

export default Manager