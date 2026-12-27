import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "./services/firebase";
import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";

function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const desinscrever = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setCarregando(false);
    });

    return () => desinscrever();
  }, []);

  async function fazerLogin() {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (erro) {
      console.error("Erro ao fazer login:", erro);
    }
  }

  async function fazerLogout() {
    try {
      await signOut(auth);
    } catch (erro) {
      console.error("Erro ao encerrar sessão:", erro);
    }
  }

  if (carregando) {
    return <p style={{ padding: "2rem" }}>Carregando a Guilda...</p>;
  }

  return usuario ? (
    <Dashboard usuario={usuario} onLogout={fazerLogout} />
  ) : (
    <LandingPage onLogin={fazerLogin} />
  );
}

export default App;