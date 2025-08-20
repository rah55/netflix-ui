import React from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
import { Link } from "react-router-dom";

export const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setMsg("Signup Successful");
    } catch (error) {
      setMsg(error.message);
    }
  };

  return (
    <>
      <div className=" bg-black h-screen px-2  ">
      
      <button className="text-red-700 font-bold text-2xl p-3"><Link to={"/"}>NETFLIX</Link></button>
      <div className="mt-10">
        <h1 className="text-white font-bold text-4xl  p-3  ">
        Sign Up
      </h1>
      <form
        className="flex
            flex-col bg-black items-center px-2 mt-2"
        onSubmit={handleSignup}
      >
        <input
          className="text-sm text-white border-2 w-full px-2 py-3 m-2 rounded"
          type="text"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        ></input>
        <input
          className="text-sm text-white border-2 w-full px-2 py-3 m-2 rounded"
          type="text"
          placeholder="Password"
          onChange={(e) => setPassword (e.target.value)}
        ></input>
        <button
          type="submit"
          className="border-1 rounded font-bold w-full m-2 py-2 text-white px-24 bg-red-600"
        >
          Sign Up
        </button>
        <a className="text-white underline "> Forgot Your Password?</a>
      </form>
      
     <p className="text-white">{msg}</p>
      </div>
        <div className=" text-white px-3 mt-10">
      <input type="checkbox" className=" m-2 "  />Remember me 
      <div className="p-2">
        <p className="text-white">Already have account? <Link  className="underline pointer" to={"/signin"}>Sign In</Link></p>
        
      </div>
    </div>
    </div>

    </>
  );
};
