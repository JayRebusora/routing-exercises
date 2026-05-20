import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import ContentPage from "./pages/ContentPage";

function App() {
  return (
    <div className="app">
      <NavBar />
      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/object/:id" element={<ContentPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
