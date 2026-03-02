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
import { googleLogin } from "apps/web/src/services";
import { RegisterInputs } from "apps/web/src/types";
export default function Index() {
  const router = useRouter()
  const [loading, setLoading] = useState(0)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit: SubmitHandler<RegisterInputs> = async (data) => {
    try {
      console.log("Form Data:", data);
      // await registerUser(data); 
    } catch (error) {
      console.error(error);
    }
  };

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
                  <Typography variant="caption" sx={{ color: 'error.main', display: 'block' }}>
                    {errors.email.message}
                  </Typography>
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
                  <Typography variant="caption" sx={{ color: 'error.main', display: 'block' }}>
                    {errors.email.message}
                  </Typography>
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
                  <Typography variant="caption" sx={{ color: 'error.main', display: 'block' }}>
                    {errors.email.message}
                  </Typography>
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
                  <Typography variant="caption" sx={{ color: 'error.main', display: 'block' }}>
                    {errors.email.message}
                  </Typography>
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
          {
            loading ?
              <Button type="submit" variant="contained" disabled fullWidth>
                lOADING...
              </Button>
              :
              <Button type="submit" variant="contained" fullWidth>
                Sign up
              </Button>
          }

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