import { useState, useEffect } from "react";
import pb from "./lib/pb";
import Login from "./pages/Login";
import Shell from "./Shell";
import Landing from "./pages/Landing";

export default function App() {
  const [authed, setAuthed] = useState(pb.authStore.isValid);

  useEffect(() => {
    const unsub = pb.authStore.onChange(() => setAuthed(pb.authStore.isValid));
    return unsub;
  }, []);

  const path = window.location.pathname;

  // Public marketing + download site at root
  if (!path.startsWith("/admin")) {
    return <Landing />;
  }

  // Hidden admin area under /admin
  if (!authed) return <Login onSuccess={() => setAuthed(true)} />;
  return <Shell />;
}
