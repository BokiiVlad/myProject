import type { FC } from "react";
import css from "./UserMenu.module.css";

interface UserMenuProps {
  handleLogout: () => void;
}

const UserMenu: FC<UserMenuProps> = ({ handleLogout }) => {
  return (
    <div className={css.wrapper}>
      <p className={css.username}>Welcome</p>
      <button className={css.button} type="button" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default UserMenu;
