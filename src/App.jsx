import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import './App.css'

import Login from "./pages/user/Login"


const AppRoutes = () => {
  return (
    <>
      <Routes>  
        <Route path="/" element={<Login />} />
      </Routes>
    </>
  );
};


const App = () => (
  <Router>
      <AppRoutes />
  </Router>
);

export default App
