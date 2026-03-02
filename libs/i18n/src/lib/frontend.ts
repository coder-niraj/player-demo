"use client"

import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import enCommon from "../locales/en/common.json"
import enAuth from "../locales/en/auth.json"
import hiCommon from "../locales/hi/common.json"
import hiAuth from "../locales/hi/auth.json"

i18n
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    ns: ["common", "auth"],
    defaultNS: "common",
    resources: {
      en: {
        common: enCommon,
        auth: enAuth,
      },
      hi: {
        common: hiCommon,
        auth: hiAuth,
      },
    },
  })

export default i18n