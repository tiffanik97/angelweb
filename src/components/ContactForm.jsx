import React from "react";
import { Formik, Form, Field } from "formik";
import { contactFormValidationSchema } from "../utils/validationSchema";

const ContactForm = ({ submitStatus, onSubmit }) => {
  if (submitStatus === "success") {
    return (
      <div className="success-wrapper">
        <div className="success-content">
          <img src="/icons/confetti.gif?v=2" alt="Celebration" className="confetti-animation" />
          <h2 className="success-title">Thank You!</h2>
          <p className="success-message">Your interest has been recorded. We'll be in touch soon!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-wrapper">
      <Formik
        initialValues={{
          name: "",
          email: "",
          company: "",
          mobile: "",
          newsletter: false
        }}
        validationSchema={contactFormValidationSchema}
        onSubmit={onSubmit}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form>
            <div className="form-group">
              <Field
                type="text"
                name="name"
                className={`form-control form-input ${errors.name && touched.name ? 'input-error' : ''}`}
                placeholder="Name"
              />
              {errors.name && touched.name && (
                <p className="error-message">{errors.name}</p>
              )}
            </div>

            <div className="form-group">
              <Field
                type="email"
                name="email"
                className={`form-control form-input ${errors.email && touched.email ? 'input-error' : ''}`}
                placeholder="Corporate Email "
              />
              {errors.email && touched.email && (
                <p className="error-message">{errors.email}</p>
              )}
            </div>

            <div className="form-group">
              <Field
                type="text"
                name="company"
                className={`form-control form-input ${errors.company && touched.company ? 'input-error' : ''}`}
                placeholder="Company"
              />
              {errors.company && touched.company && (
                <p className="error-message">{errors.company}</p>
              )}
            </div>

            <div className="form-group">
              <Field
                type="tel"
                name="mobile"
                className={`form-control form-input ${errors.mobile && touched.mobile ? 'input-error' : ''}`}
                placeholder="Mobile"
              />
              {errors.mobile && touched.mobile && (
                <div className="error-message">{errors.mobile}</div>
              )}
            </div>

            <div className="checkbox-row">
              <Field
                type="checkbox"
                id="newsletter"
                name="newsletter"
                className="checkbox-input"
              />
              <label htmlFor="newsletter" className="checkbox-label">
                I would like to receive newsletters and updates
              </label>
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Notify Me"}
            </button>

            {submitStatus === "error" && (
              <p className="form-status error">Something went wrong. Please try again.</p>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ContactForm;
