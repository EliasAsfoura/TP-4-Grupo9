import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Inicio from "./Containers/Inicio"
import RegistrarAlumnos from "./Containers/RegistrarAlumnos"

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/inicio" element={<Inicio/>}/>
        <Route path="/registrarAlumno" element={<RegistrarAlumnos/>}/>
      </Routes>
    </Router>
  )
}

export default App
