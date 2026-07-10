import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import AddMission from "./components/AddMission";
import SearchMission from "./components/SearchMission";
import ViewAll from "./components/ViewAll";
import DeleteMission from "./components/DeleteMission";

function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<ViewAll />} />
        <Route path="/missions" element={<ViewAll />} />
        <Route path="/add" element={<AddMission />} />
        <Route path="/search" element={<SearchMission />} />
        <Route path="/delete" element={<DeleteMission />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;