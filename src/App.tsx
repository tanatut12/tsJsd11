import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeContainer from "./pages/Home/HomeContainer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeContainer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
