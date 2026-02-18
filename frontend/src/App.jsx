import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { authSliceActions } from "./store/authSlice";
import AllBugs from "./components/AllBugs";
import BugDetails from "./components/BugDetails";
import CreateBug from "./components/CreateBug";
import SubmitSolution from "./components/SubmitSolution";
import MyBugs from "./components/MyBugs";
import CreatorBugDetails from "./components/CreatorBugDetails";
import Navbar from "./components/Navbar";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      dispatch(authSliceActions.login());
    }
  }, []);
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/all-bugs" element={<AllBugs />} />
        <Route path="/bug-details/:id" element={<BugDetails />} />
        <Route path="/create-bug" element={<CreateBug />} />
        <Route path="/my-bugs" element={<MyBugs />} />
        <Route path="/submit-solution/:id" element={<SubmitSolution />} />
        <Route path="/creator-bug/:id" element={<CreatorBugDetails />} />
      </Routes>
    </>
  );
}

export default App;
