import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import BlogDetail from "./pages/BlogDetail";
import BlogFeeds from "./pages/BlogFeeds";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="pt-20 min-h-screen bg-indigo-100">
        <Routes>
          <Route path="/" element={<BlogFeeds />} />
          <Route path="/feeds" element={<BlogFeeds />} />
          <Route path="/feeds/:id" element={<BlogDetail />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;