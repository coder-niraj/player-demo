"use client";

import "./global.css";
import ThemeRegistry from "../theme/ThemeRegistry";
import { frontendI18n } from "@org/i18n"
import { I18nextProvider } from "react-i18next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <I18nextProvider i18n={frontendI18n}>
          <ThemeRegistry>{children}</ThemeRegistry>
        </I18nextProvider>
      </body>
    </html>
  );
}