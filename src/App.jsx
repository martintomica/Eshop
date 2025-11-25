import { useEffect, useState } from "react";
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import Header from "./Header";
import Home from "./Home";

function App() {

  return (
    <Router>
      <Header />
      <div style={{ paddingTop: "60px"}}>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/services" element={<h1>Služby</h1>}></Route>
          <Route path="/about" element={<h1>O nás</h1>}></Route>
          <Route path="/contact" element={<h1>Kontakt</h1>}></Route>
        </Routes>
      </div>
        
    </Router>
  );
}

export default App;