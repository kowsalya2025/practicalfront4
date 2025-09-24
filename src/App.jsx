import React from "react";
import Navbar from "./Navbar";

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container mt-5 text-center">
        <h1 className="fw-bold">Welcome to My Website</h1>
        <p className="lead">A stylish navbar with active highlight & hover effects 🚀</p>
      </div>
    </div>
  );
}
