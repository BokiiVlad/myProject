import type { FC } from "react";
import LoginForm from "../../components/LoginForm/LoginForm";
import type { User } from "../../components/App/App";

interface LoginPageProps {
  handleLogin: (data: User) => void;
}

const LoginPage: FC<LoginPageProps> = ({ handleLogin }) => {
  return (
    <>
      <h2>Please log in</h2>
      <LoginForm handleLogin={handleLogin} />
    </>
  );
};

export default LoginPage;
