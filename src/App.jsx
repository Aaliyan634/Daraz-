import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Product from "./pages/ProductDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>
      <Navbar onSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home search={search} />} />
        <Route
          path="/product/:id"
          element={
            <ProtectedRoute>
              <Product />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
