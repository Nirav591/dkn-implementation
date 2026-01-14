import { NavLink, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import UploadAssetPage from "./pages/UploadAssetPage";
import ValidateAssetsPage from "./pages/ValidateAssetsPage";
import SearchPage from "./pages/SearchPage";

const App = () => {
  return (
    <div className="app-shell">
      <header className="navbar">
        <h1>Digital Knowledge Network</h1>
        <nav>
          <NavLink to="/">Search</NavLink>
          <NavLink to="/upload">Upload</NavLink>
          <NavLink to="/validate">Validate</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
      </header>

      <main className="page">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/upload" element={<UploadAssetPage />} />
          <Route path="/validate" element={<ValidateAssetsPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
