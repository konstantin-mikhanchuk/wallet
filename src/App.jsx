import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { GlobalStyles } from "./GlobalStyles";
import { AuthProvider } from "./context/AuthContext";
import { ExpensesProvider } from "./context/ExpensesContext";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { LoginPage } from "./pages/LoginPage/LoginPage";
import { RegisterPage } from "./pages/RegisterPage/RegisterPage";
import { MainPage } from './pages/MainPage/MainPage';
import { AnalysisPage } from './pages/AnalysisPage/AnalysisPage';

function App() {
  return (
    <AuthProvider>
      <ExpensesProvider>
        <BrowserRouter>
          <GlobalStyles />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <MainPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analysis"
              element={
                <ProtectedRoute>
                  <AnalysisPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </ExpensesProvider>
    </AuthProvider>
  );
}

export default App;
