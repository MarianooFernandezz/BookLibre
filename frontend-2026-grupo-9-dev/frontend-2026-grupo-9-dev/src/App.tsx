import "./App.css";
import { AppRouter } from "./Routes";
import { AuthProvider } from "./Context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <div className="Ap">
        <AppRouter></AppRouter>
      </div>
    </AuthProvider>
  );
}

export default App;
