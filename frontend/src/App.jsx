import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Pendientes from "./pages/Pendientes";
import Conciliadas from "./pages/Conciliadas";
import Hallazgos from "./pages/Hallazgos";
import Problemas from "./pages/Problemas";
import ErroresPrefijo from "./pages/ErroresPrefijo";


import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/pendientes" element={<Pendientes />} />
        <Route path="/conciliadas" element={<Conciliadas />} />
        <Route path="/hallazgos" element={<Hallazgos />}/>
        <Route path="/problemas"element={<Problemas />}/>
        
        
        
        <Route path="/errores-prefijo" element={<ErroresPrefijo />}/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;