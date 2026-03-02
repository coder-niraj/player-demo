"use client";

import { Button, TextField, Typography, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t, i18n } = useTranslation(["common","auth"]);

  return (
    <Stack spacing={2} sx={{ maxWidth: 400, m: "auto", mt: 10 }}>
      <Typography variant="h5">{t("auth:login")}</Typography>

      <TextField label={t("auth:email")} />
      <TextField label={t("auth:password")} />

      <Button
        variant="contained"
        onClick={() =>
          i18n.changeLanguage(i18n.language === "en" ? "hi" : "en")
        }
      >
        {t("common:languageSwitch")}
      </Button>
    </Stack>
  );
}