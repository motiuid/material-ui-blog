import React from 'react';
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import AlgorithmVisualizer from "./components/algorithms/AlgorithmVisualizer";

export const routes = () => (
    <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/algorithms" element={<AlgorithmVisualizer />} />
    </Routes>
)

export default routes;