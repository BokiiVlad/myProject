import "./App.css";
import { Route, Routes } from "react-router-dom";
import { useState } from "react";

import HomePage from "../../pages/HomePage/HomePage";
import RegistrationPage from "../../pages/RegistrationPage/RegistrationPage";
import LoginPage from "../../pages/LoginPage/LoginPage";
import RecipesPage from "../../pages/RecipesPage/RecipesPage";

import RestrictedRoute from "../RestrictedRoute/RestrictedRoute";
import PrivateRoute from "../PrivateRoute/PrivateRoute";
import Layout from "../Layout/Layout";

export interface User {
  name: string;
  email: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (data: User) => setUser(data);
  const handleRegister = (data: User) => setUser(data);
  const handleLogout = () => setUser(null);

  const isLoggedIn = !!user;

  return (
    <Layout isLoggedIn={isLoggedIn} handleLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/register"
          element={
            <RestrictedRoute redirectTo="/recipes" isLoggedIn={isLoggedIn}>
              <RegistrationPage handleRegister={handleRegister} />
            </RestrictedRoute>
          }
        />

        <Route
          path="/login"
          element={
            <RestrictedRoute redirectTo="/recipes" isLoggedIn={isLoggedIn}>
              <LoginPage handleLogin={handleLogin} />
            </RestrictedRoute>
          }
        />

        <Route
          path="/recipes"
          element={
            <PrivateRoute redirectTo="/login" isLoggedIn={isLoggedIn}>
              <RecipesPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </Layout>
  );
}

export default App;
