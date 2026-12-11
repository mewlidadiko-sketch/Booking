import { Route, Routes } from "react-router-dom";
import List from "./pages/list/List";
// import Home from "./pages/home/Home";
import Hotel from "./pages/hotel/Hotel";
import Home from "./pages/home/Home";
import Navbar from "./components/navbar/Navbar";
function App() {
  return (
    
    <div>
   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<List />} />
        <Route path="/hotels/:id" element={<Hotel />} />
      </Routes>
    </div>
  );
}

export default App;
