import type { FC } from "react";
import { Field, Form, Formik } from "formik";
import type { FormikHelpers } from "formik";
import css from "./LoginForm.module.css";
import { loginUser } from "../../services/auth";
import type { User } from "../../components/App/App";

interface LoginData {
  email: string;
  password: string;
}

interface LoginFormProps {
  handleLogin: (data: User) => void;
}

const LoginForm: FC<LoginFormProps> = ({ handleLogin }) => {
  const handleSubmit = async (
    values: LoginData,
    { setSubmitting, resetForm, setErrors }: FormikHelpers<LoginData>
  ) => {
    try {
      const response = await loginUser(values);

      handleLogin({ name: response.name, email: response.email });

      resetForm();
    } catch (error) {
      setErrors({ email: "Invalid email or password" });
      console.log(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik initialValues={{ email: "", password: "" }} onSubmit={handleSubmit}>
      {({ isSubmitting }) => (
        <Form className={css.form}>
          <label className={css.label} htmlFor="email">
            Email
          </label>
          <Field className={css.input} name="email" type="text" id="email" />

          <label className={css.label} htmlFor="password">
            Password
          </label>
          <Field
            className={css.input}
            name="password"
            type="password"
            id="password"
          />

          <button className={css.button} type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log In"}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default LoginForm;
