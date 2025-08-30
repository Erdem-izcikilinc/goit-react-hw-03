// src/components/ContactForm/ContactForm.jsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { nanoid } from "nanoid";
import styles from "./ContactForm.module.css";

const schema = Yup.object({
  name: Yup.string().min(3).max(50).required("Required"),
  number: Yup.string().min(3).max(50).required("Required"),
});

export default function ContactForm({ onAdd }) {
  return (
    <Formik
      initialValues={{ name: "", number: "" }}
      validationSchema={schema}
      onSubmit={(values, { resetForm }) => {
        onAdd({ id: nanoid(), ...values });
        resetForm();
      }}
    >
      <Form className={styles.form}>
        <div className={styles.formBox}>
          <label>
            Name
            <Field name="name" />
            <ErrorMessage name="name" component="div" className={styles.error} />
          </label>

          <label>
            Number
            <Field name="number" />
            <ErrorMessage name="number" component="div" className={styles.error} />
          </label>

          <button type="submit" className={styles.addBtn}>Add contact</button>
        </div>
      </Form>
    </Formik>
  );
}
