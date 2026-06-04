import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
  Container,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const validationSchemas = [
  Yup.object({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
  }),
  Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Phone is required"),
  }),
  Yup.object({
    address: Yup.string().required("Address is required"),
  }),
];

const StyledCard = styled(Card)({
  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
  borderRadius: "12px",
});

const StyledButton = styled(Button)({
  textTransform: "none",
  fontSize: "16px",
  fontWeight: 600,
});

export default function StepperForm() {
  const [step, setStep] = useState(0);
  const [submitMessage, setSubmitMessage] = useState("");

  const steps = ["Personal Info", "Contact Info", "Address"];

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  };

  const handleSubmit = (values) => {
    if (step === steps.length - 1) {
      console.log("Form Data:", values);
      setSubmitMessage("✓ Form Submitted Successfully!");
      setTimeout(() => {
        setStep(0);
        setSubmitMessage("");
      }, 2000);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <StyledCard>
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              mb: 4,
              fontWeight: 700,
              textAlign: "center",
              color: "#1976d2",
            }}
          >
            Multi-Step Form
          </Typography>

          <Stepper activeStep={step} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {submitMessage && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {submitMessage}
            </Alert>
          )}

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchemas[step]}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, handleChange, handleBlur }) => (
              <Form>
                <Box sx={{ minHeight: "200px" }}>
                  {step === 0 && (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <TextField
                        fullWidth
                        label="First Name"
                        name="firstName"
                        variant="outlined"
                        value={values.firstName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.firstName && !!errors.firstName}
                        helperText={touched.firstName && errors.firstName}
                      />
                      <TextField
                        fullWidth
                        label="Last Name"
                        name="lastName"
                        variant="outlined"
                        value={values.lastName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.lastName && !!errors.lastName}
                        helperText={touched.lastName && errors.lastName}
                      />
                    </Box>
                  )}

                  {step === 1 && (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        variant="outlined"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.email && !!errors.email}
                        helperText={touched.email && errors.email}
                      />
                      <TextField
                        fullWidth
                        label="Phone"
                        name="phone"
                        variant="outlined"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.phone && !!errors.phone}
                        helperText={touched.phone && errors.phone}
                      />
                    </Box>
                  )}

                  {step === 2 && (
                    <TextField
                      fullWidth
                      label="Address"
                      name="address"
                      multiline
                      rows={4}
                      variant="outlined"
                      value={values.address}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.address && !!errors.address}
                      helperText={touched.address && errors.address}
                    />
                  )}
                </Box>

                <Box sx={{ display: "flex", gap: 2, mt: 4, justifyContent: "flex-end" }}>
                  {step > 0 && (
                    <StyledButton
                      variant="outlined"
                      onClick={() => setStep(step - 1)}
                      sx={{ px: 3 }}
                    >
                      Previous
                    </StyledButton>
                  )}
                  <StyledButton
                    type="submit"
                    variant="contained"
                    sx={{ px: 3 }}
                  >
                    {step === steps.length - 1 ? "Submit" : "Next"}
                  </StyledButton>
                </Box>
              </Form>
            )}
          </Formik>
        </CardContent>
      </StyledCard>
    </Container>
  );
}