import * as React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  Card as MuiCard
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { Link, useNavigate } from "react-router-dom";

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
  maxWidth: "420px",
  padding: theme.spacing(4),
  borderRadius: "30px",
  border: "3px solid orange",
  boxShadow: "0 10px 30px rgba(255,165,0,0.15)"
}));

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "20px",
    "& fieldset": { borderColor: "orange", borderWidth: "2px" },
    "&:hover fieldset": { borderColor: "darkorange" },
    "&.Mui-focused fieldset": { borderColor: "orange" }
  }
};

/* ================= Компоненти ================= */

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();
    // поки без валідації
    navigate("/"); // перекидає на головну
  };

  return (
    <PageWrapper>
      <Card>
        <Typography variant="h4" sx={{ textAlign: "center", fontWeight: "bold", mb: 3 }}>
          Вхід в акаунт
        </Typography>

        <Box component="form" onSubmit={handleLogin} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

          <TextField
            label="Логін"
            fullWidth
            required
            sx={inputStyles}
          />

          <TextField
            label="Пароль"
            type="password"
            fullWidth
            required
            sx={inputStyles}
          />

          <Button
            type="submit"
            fullWidth
            sx={{
              backgroundColor: "orange",
              color: "white",
              borderRadius: "30px",
              padding: "12px",
              fontWeight: "bold",
              fontSize: "16px",
              "&:hover": { backgroundColor: "darkorange" }
            }}
          >
            Увійти
          </Button>

          <Typography sx={{ textAlign: "center" }}>
            Немає акаунта?{" "}
            <Link
              to="/register"
              style={{ color: "orange", fontWeight: "bold", textDecoration: "none" }}
            >
              Зареєструватися
            </Link>
          </Typography>

        </Box>
      </Card>
    </PageWrapper>
  );
};

export default LoginPage;
