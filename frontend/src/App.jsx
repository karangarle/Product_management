import React from "react";
import Layout from "./layout/Layout";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";
import About from "./view/About/components/About";
import Contact from "./view/Contact/components/Contact";
import Dashboard from "./view/Dashboard/index";
import Product from "./view/Product/index";
import ProductModel from "./view/Product/components/model";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <ToastContainer />

      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="product" element={<Product />} />
            <Route path="product/add" element={<ProductModel />} />
            <Route path="product/edit/:id" element={<ProductModel />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
