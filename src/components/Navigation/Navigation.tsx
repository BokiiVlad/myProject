import type { FC } from "react";
import { NavLink } from "react-router-dom";
import { IoHomeSharp } from "react-icons/io5";
import css from "./Navigation.module.css";

interface NavigationProps {
  isLoggedIn: boolean;
}

const Navigation: FC<NavigationProps> = ({ isLoggedIn }) => {
  return (
    <div className={css.wrapper}>
      <NavLink className={css.link} to="/">
        <IoHomeSharp className={css.icon} />
      </NavLink>

      {isLoggedIn && (
        <NavLink className={css.link} to="/recipes">
          Recipes
        </NavLink>
      )}
    </div>
  );
};

export default Navigation;
