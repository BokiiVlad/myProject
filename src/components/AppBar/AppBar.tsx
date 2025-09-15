import type { FC } from "react";
import css from "./AppBar.module.css";
import AuthNav from "../AuthNav/AuthNav";
import UserMenu from "../UserMenu/UserMenu";
import Navigation from "../Navigation/Navigation";

interface AppBarProps {
  isLoggedIn: boolean;
  handleLogout: () => void;
}

const AppBar: FC<AppBarProps> = ({ isLoggedIn, handleLogout }) => {
  return (
    <header className={css.header}>
      <Navigation isLoggedIn={isLoggedIn} />
      {isLoggedIn ? <UserMenu handleLogout={handleLogout} /> : <AuthNav />}
    </header>
  );
};

export default AppBar;
