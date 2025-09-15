import type { FC } from "react";
import { Field, Form, Formik, type FormikHelpers } from "formik";
import css from "./RegistrationForm.module.css";
import { registerUser } from "../../services/auth";
import type { User } from "../../components/App/App";

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface RegistrationFormProps {
  handleRegister: (data: User) => void;
}

const RegistrationForm: FC<RegistrationFormProps> = ({ handleRegister }) => {
  const handleSubmit = async (
    values: RegisterData,
    { setSubmitting, resetForm, setErrors }: FormikHelpers<RegisterData>
  ) => {
    try {
      const response = await registerUser(values);

      handleRegister({ name: response.name, email: response.email });

      resetForm();
    } catch (error) {
      setErrors({ email: "Email already exists" });
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{ name: "", email: "", password: "" }}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={css.form}>
          <label className={css.label} htmlFor="name">
            Name
          </label>
          <Field className={css.input} name="name" id="name" type="text" />

          <label className={css.label} htmlFor="email">
            Email
          </label>
          <Field className={css.input} name="email" id="email" type="email" />

          <label className={css.label} htmlFor="password">
            Password
          </label>
          <Field
            className={css.input}
            name="password"
            id="password"
            type="password"
          />

          <button className={css.button} type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default RegistrationForm;
