import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-yellow-50 text-gray-900">
        <Header />
        <main className="max-w-6xl mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<AuthWrapper mode="login" />} />
            <Route path="/signup" element={<AuthWrapper mode="signup" />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

// --- COMPONENTES OMITIDOS PARA BREVIDADE, INSIRA SEU CÓDIGO AQUI ---
