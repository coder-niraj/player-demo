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
  Select,
  MenuItem,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { css } from '@emotion/react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { loginInputs } from 'apps/web/src/types';
import { googleLogin } from "apps/web/src/services";
import { loginEmail } from "apps/web/src/services";
import { apiCall } from 'apps/web/src/api';
import { API_CONFIG } from 'apps/web/src/api/all';
import { useTranslation } from "react-i18next"

export default function Index() {
  const router = useRouter();
  const [language,setLanguage] = useState('en')
  const { t,i18n } = useTranslation("auth")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  
const handleAuthSuccess = (res: any) => {
  console.log("logged in")
    // router.push('/');
  };
  const onSubmit: SubmitHandler<loginInputs> = async (data) => {
    setError(null)
    setLoading(true)
    try {
      const Id = await loginEmail(data);
      let res = await apiCall('post', {}, {
        idToken: Id
      }, API_CONFIG.AUTH.LOGIN)
      if(res.success){
        handleAuthSuccess(res)
        setLoading(false)
      }else{
      setError(t("loginFailed"))
      setLoading(false)
      }
    } catch (error) {
      setError(t("loginFailed"))
      setLoading(false)
    }
  };
  const loginGoogle = async () => {
    try {
      const Id = await googleLogin();
      let res = await apiCall('post', {}, {
        idToken: Id
      }, API_CONFIG.AUTH.LOGIN)
      if(res.success){
        handleAuthSuccess(res)
      }
    } catch (error) {
     setError(t('googleLoginFailed'))
    }
  };
  const handleChange=(event)=>{
    setLanguage(event.target.value)
    i18n.changeLanguage(event.target.value)
  }
  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Select
          value={language}
          onChange={handleChange}
          displayEmpty
          inputProps={{ 'aria-label': 'Without label' }}
        >
          <MenuItem value={"en"}>English</MenuItem>
          <MenuItem value={"hi"}>Hindi</MenuItem>
        </Select>
      <Card variant="outlined" sx={{ p: 3 }}>
        <Typography fontSize={'25px'} textAlign={'center'}>
          {t('login')}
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
                required: t('emailRequired'),
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: t('invalidEmailFormat'),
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

          <FormControl fullWidth>
            <Box
              sx={{ display: 'flex', justifyContent: 'space-between' }}
            ></Box>
            <TextField
              id="password"
              placeholder="••••••"
              type="password"
              {...register("password", {
                required: t('passwordRequired'),
              })}
              fullWidth
            />
            {errors.password ?
              <Typography variant="caption" sx={{ color: 'error.main', display: 'block' }}>
                {errors.password.message}
              </Typography>
              : ""}
            <Grid container>
              <Grid size={6}>
                <FormControlLabel
                  control={<Checkbox value="remember" color="primary" />}
                  label={t("showPassword")}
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
                  {t('signIn')}
                </Link>
              </Grid>
            </Grid>
          </FormControl>
         {
            loading ?
              <Button type="submit" variant="contained" disabled fullWidth>
                {t('loading')}...
              </Button>
              :
              <Button type="submit" variant="contained" fullWidth>
               {t('signIn')}
              </Button>
          }
          <Typography sx={{ textAlign: 'center' }}>
           {t('dontHaveAccount')}{' '}
            <Link
              style={{ cursor: 'pointer' }}
              onClick={() => router.push('register')}
              variant="body2"
            >
              {t('signUp')}
            </Link>
          </Typography>

          <Divider> or </Divider>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={()=>loginGoogle()}

            >
              {t("googleSignIn")}
            </Button>
          </Box>
        </Box>
      </Card>
    </Container>
  );
}
