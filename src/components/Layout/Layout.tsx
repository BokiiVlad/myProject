import type { FC, ReactNode } from "react";
import AppBar from "../AppBar/AppBar";
import css from "./Layout.module.css";

interface LayoutProps {
  children: ReactNode;
  isLoggedIn: boolean;
  handleLogout: () => void;
}

const Layout: FC<LayoutProps> = ({ children, isLoggedIn, handleLogout }) => {
  return (
    <div className={css.container}>
      <AppBar isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
      {children}
    </div>
  );
};

export default Layout;
