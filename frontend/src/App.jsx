import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import RegisterComplaint from "./pages/RegisterComplaint";
import ViewComplaints from "./pages/ViewComplaints";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterComplaint />} />
        <Route path="/complaints" element={<ViewComplaints />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;