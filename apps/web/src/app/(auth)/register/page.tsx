"use client";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Tabs,
  Tab,
  Card,
  Link,
  Divider,
  FormLabel,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
} from "@mui/material";
import { css } from "@emotion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { auth, RegisterData, registerEmail } from "@org/firebase"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
export default function Index() {
  // 0 = Login, 1 = Register
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit: SubmitHandler = async (data) => {
    console.log("Form Data:", data);
    let user = await registerEmail(data)
  };
  const googleLogin = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    const idToken = await user.getIdToken();
    console.log(idToken);
  }
  return (

    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card variant="outlined" sx={{ p: 3 }}>
        <Typography fontSize={"25px"} textAlign={'center'} css={css`
          padding: 10px 10px;
          `}>
          Register
        </Typography>
        <br />
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >

          <Grid container spacing={5}>
            <Grid size={6}>
              <FormControl fullWidth>

                <TextField
                  id="firstName"
                  type="text"
                  {...register("firstName", {
                    required: "first Name is required",

                  })}
                  placeholder="Enter First Name"
                  autoFocus
                  fullWidth
                />
                {errors.firstName ?
                  <span css={css`
                  color:red;
                  padding: 0px;
                  `}>
                    {errors.firstName.message}
                  </span>
                  : ""}
              </FormControl>

            </Grid>
            <Grid size={6}>
              <FormControl fullWidth>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                </Box>
                <TextField
                  id="lastName"
                  placeholder="Enter Last Name"
                  type="text"
                  {...register("lastName", {
                    required: "last Name is required",
                  })}
                  fullWidth
                />

                {errors.lastName ?
                  <span css={css`
                  color:red;
                  padding: 0px;
                  `}>
                    {errors.lastName.message}
                  </span>
                  : ""}
              </FormControl>
            </Grid>

          </Grid>
          <Grid container spacing={5}>
            <Grid size={6}>
              <FormControl fullWidth>
                <TextField
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  autoFocus
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Invalid email format"
                    }
                  })}

                  fullWidth
                />
                {errors.email ?
                  <span css={css`
                  color:red;
                  padding: 0px;
                  `}>
                    {errors.email.message}
                  </span>
                  : ""}
              </FormControl>

            </Grid>
            <Grid size={6}>
              <FormControl fullWidth>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>

                </Box>
                <TextField
                  id="password"
                  {...register("password", {
                    required: "Password is required",
                  })}
                  placeholder="••••••"
                  type="password"
                  autoComplete="current-password"

                  fullWidth
                />
                {errors.password ?
                  <span css={css`
                  color:red;
                  padding: 0px;
                  `}>

                    {errors.password.message}
                  </span>
                  : ""}
              </FormControl>

            </Grid>
          </Grid>
          <Grid container >
            <Grid size={6}>

              <FormControlLabel
                control={<Checkbox value="remember" color="primary" />}
                label="Show Password"
              />
            </Grid>
            <Grid size={6}>
              <Link
                component="button"
                type="button"
                variant="body2"
                css={css`padding-top:18px;`}
                sx={{ alignSelf: "baseline" }}
              >
                Forgot your password?
              </Link>
            </Grid>
          </Grid>

          <Button type="submit" variant="contained" fullWidth>
            Sign in
          </Button>

          <Typography sx={{ textAlign: "center" }}>
            have an account?{" "}
            <Link style={{ cursor: "pointer" }} onClick={() => router.push('/login')} variant="body2">
              Sign in
            </Link>
          </Typography>



          <Divider>or</Divider>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => googleLogin()}
            >
              Sign in with Google
            </Button>

          </Box>
        </Box>
      </Card>

    </Container >
  );
}