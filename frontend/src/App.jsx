import { Navbar } from "./component/Navbar";
import "./App.css";
import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import {Home} from "./pages/Home";
import {Signin} from "./pages/Signin";
import { Signup } from "./pages/Signup";
import { Movie } from "./pages/Movie";

function App() {
  return (
    <> <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/movie" element={<Movie />} />
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
