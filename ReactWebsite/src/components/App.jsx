import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Article from "./Article";
import Home from "./Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />    
        <Route path="about" element={<Article />} /> 
        <Route path="contact" element={<Article />} />
      </Route>
      
      {/* Optional 404 */}
      <Route path="*" element={<h1>Page Not Found</h1>} />
    </Routes>
  );
}

export default App;
