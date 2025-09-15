import type { FC } from "react";
import RegistrationForm from "../../components/RegistrationForm/RegistrationForm";
import css from "./RegistrationPage.module.css";
import type { User } from "../../components/App/App";

interface RegistrationPageProps {
  handleRegister: (data: User) => void;
}

const RegistrationPage: FC<RegistrationPageProps> = ({ handleRegister }) => {
  return (
    <>
      <h2 className={css.title}>Register your account</h2>
      <RegistrationForm handleRegister={handleRegister} />
    </>
  );
};

export default RegistrationPage;
