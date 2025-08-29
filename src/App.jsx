import { HelmetProvider } from "react-helmet-async";
import "./App.css";
import MainPage from "./components/MainPage";
import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <HelmetProvider>
      <Navbar />
      <MainPage />
    </HelmetProvider>
  );
}

export default App;
