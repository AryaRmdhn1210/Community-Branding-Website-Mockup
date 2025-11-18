import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ProfilPage } from "./pages/ProfilPage";
import { UMKMPage } from "./pages/UMKMPage";
import { SasiranganPage } from "./pages/SasiranganPage";
import { KontakPage } from "./pages/KontakPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "profil":
        return <ProfilPage />;
      case "umkm":
        return <UMKMPage onNavigate={setCurrentPage} />;
      case "sasirangan":
        return <SasiranganPage />;
      case "kontak":
        return <KontakPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
