import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dasboard";

function App() {

  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  return (
    <div>
      {page === "login" ? (
        <Login 
          goToRegister={() => setPage("register")} 
          onLogin={(userData) => {
            setUser(userData);
            setPage("dashboard");
          }}
        />
      ) : page === "register" ? (
        <Register goToLogin={() => setPage("login")} />
      ) : (
        <Dashboard 
          user={user} 
          logout={() => setPage("login")} 
        />
      )}
    </div>
  );
}

export default App;