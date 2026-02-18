import * as React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  Card as MuiCard,
  Divider
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as yup from "yup";

/* ================= Стилі ================= */

const PageWrapper = styled(Stack)(() => ({
  minHeight: "100vh",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "white",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "6px",
    backgroundColor: "orange"
  }
}));

const Card = styled(MuiCard)(({ theme }) => ({
  width: "100%",
  maxWidth: "450px",
  padding: theme.spacing(4),
  borderRadius: "30px",
  border: "3px solid orange",
  boxShadow: "0 10px 30px rgba(255,165,0,0.15)"
}));

const GoogleIcon = () => (
  <svg
    style={{ width: 20, height: 20, marginRight: 8 }}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 533.5 544.3"
  >
    <path fill="#4285f4" d="M533.5 278.4c0-18.5-1.5-36.2-4.5-53.4H272v101h146.8c-6.3 33.8-25 62.5-53.5 81.7v67h86.3c50.5-46.6 79.9-115 79.9-196.3z"/>
    <path fill="#34a853" d="M272 544.3c72.8 0 134-24.1 178.6-65.5l-86.3-67c-23.9 16-54.5 25.6-92.3 25.6-70.9 0-131-47.9-152.5-112.1h-90v70.4C81.4 488 169.4 544.3 272 544.3z"/>
    <path fill="#fbbc04" d="M119.5 320.3c-7-21-11-43.4-11-66.3s4-45.3 11-66.3v-70.4h-90C17 183.8 0 227.4 0 272s17 88.2 48.5 118.8l71-70.5z"/>
    <path fill="#ea4335" d="M272 107.7c39.5 0 75 13.6 103.1 40.3l77.3-77.3C403.6 24.4 345.9 0 272 0 169.4 0 81.4 56.3 48.5 139.3l71 70.4c21.5-64.2 81.6-112 152.5-112z"/>
  </svg>
);

/* ================= Валідація ================= */

const validationSchema = yup.object({
  username: yup.string().required("Вкажіть ім'я користувача"),
  email: yup.string().email("Невірний email").required("Вкажіть email"),
  password: yup.string().min(6, "Мінімум 6 символів").required("Вкажіть пароль"),
  confirmPassword: yup.string()
     .oneOf([yup.ref("password"), null], "Паролі не збігаються")
     .required("Підтвердіть пароль")
});

/* ================= Компоненти ================= */

const RegisterPage = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // Поки просто перекидає на головну
      console.log("Дані для реєстрації:", values);
      navigate("/");
    }
  });

  return (
    <PageWrapper>
      <Card>
        <Typography variant="h4" sx={{ textAlign: "center", fontWeight: "bold", mb: 3 }}>
          Реєстрація
        </Typography>

        <Box component="form" onSubmit={formik.handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

          <TextField
            label="Ім'я користувача"
            name="username"
            fullWidth
            required
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.username && Boolean(formik.errors.username)}
            helperText={formik.touched.username && formik.errors.username}
            sx={inputStyles}
          />

          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            required
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
            sx={inputStyles}
          />

          <TextField
            label="Пароль"
            name="password"
            type="password"
            fullWidth
            required
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
            sx={inputStyles}
          />

          <TextField
            label="Підтвердіть пароль"
            name="confirmPassword"
            type="password"
            fullWidth
            required
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
            helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
            sx={inputStyles}
          />

          <Button type="submit" fullWidth sx={registerButtonStyles}>
            Зареєструватися
          </Button>

          <Divider sx={{ my: 3, borderColor: "orange" }}>або</Divider>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            sx={googleButtonStyles}
            onClick={() => alert("Реєстрація через Google (потрібна реалізація бекенду)")}
          >
            Зареєструватися через Google
          </Button>

          <Typography sx={{ textAlign: "center", mt: 3 }}>
            Вже маєте акаунт?{" "}
            <Link to="/login" style={{ color: "orange", fontWeight: "bold", textDecoration: "none" }}>
              Увійти
            </Link>
          </Typography>

        </Box>
      </Card>
    </PageWrapper>
  );
};

/* ================= Стилі ================= */

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "20px",
    "& fieldset": { borderColor: "orange", borderWidth: "2px" },
    "&:hover fieldset": { borderColor: "darkorange" },
    "&.Mui-focused fieldset": { borderColor: "orange" }
  }
};

const registerButtonStyles = {
  backgroundColor: "orange",
  color: "white",
  borderRadius: "30px",
  padding: "12px",
  fontWeight: "bold",
  fontSize: "16px",
  "&:hover": { backgroundColor: "darkorange" }
};

const googleButtonStyles = {
  borderRadius: "30px",
  borderColor: "orange",
  color: "orange",
  fontWeight: "bold",
  fontSize: "16px",
  textTransform: "none",
  "&:hover": { backgroundColor: "rgba(255,165,0,0.1)", borderColor: "darkorange" }
};

export default RegisterPage;
