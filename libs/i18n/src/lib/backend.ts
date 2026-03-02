import i18next from "i18next"

import enCommon from "../locales/en/common.json"
import enAuth from "../locales/en/auth.json"
import hiCommon from "../locales/hi/common.json"
import hiAuth from "../locales/hi/auth.json"

export const backendI18n = i18next.createInstance()

backendI18n.init({
  fallbackLng: "en",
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