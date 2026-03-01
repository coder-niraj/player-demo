'use client';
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
} from '@mui/material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { css } from '@emotion/react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { loginEmail } from '@org/firebase';
export default function Index() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit: SubmitHandler = async (data) => {
    console.log("Form Data:", data);
    let user = await loginEmail(data)
    console.log(user);
  };
  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card variant="outlined" sx={{ p: 3 }}>
        <Typography fontSize={'25px'} textAlign={'center'}>
          Login
        </Typography>
        <br />
        <Box
          onSubmit={handleSubmit(onSubmit)}
          component="form"
          noValidate
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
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

          <FormControl fullWidth>
            <Box
              sx={{ display: 'flex', justifyContent: 'space-between' }}
            ></Box>
            <TextField
              id="password"
              placeholder="••••••"
              type="password"
              {...register("password", {
                required: "Password is required",
              })}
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
            <Grid container>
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
                  css={css`
                    padding-top: 18px;
                  `}
                  sx={{ alignSelf: 'baseline' }}
                >
                  Forgot your password ?
                </Link>
              </Grid>
            </Grid>
          </FormControl>

          <Button type="submit" variant="contained" fullWidth>
            Sign in
          </Button>
          <Typography sx={{ textAlign: 'center' }}>
            don't have an account?{' '}
            <Link
              style={{ cursor: 'pointer' }}
              onClick={() => router.push('register')}
              variant="body2"
            >
              Sign up
            </Link>
          </Typography>

          <Divider> or </Divider>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => alert('Sign in with Google')}
            >
              Sign in with Google
            </Button>
          </Box>
        </Box>
      </Card>
    </Container>
  );
}
