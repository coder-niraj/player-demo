"use client";
import './global.css';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { css } from "@emotion/react";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const theme = createTheme({
    palette: {
      primary: {
        main: "#2563eb"
      },
      secondary: {
        main: "#7c3aed"
      }
    },
    shape: {
      borderRadius: 12
    },
    typography: {
      fontFamily: "Inter, sans-serif",
      h5: {
        fontWeight: 1000
      }
    },
    components: {
      MuiTextField: {
        defaultProps: {
          variant: "standard", // default variant
          fullWidth: true,
          size: "small",
        },
        styleOverrides: {
          root: {
            marginBottom: "16px", // spacing between inputs
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            borderRadius: 10
          }
        }
      }
    }
  });
  return (
    <html lang="en">

      <body>
        <ThemeProvider theme={theme}>
          {children}
        </ThemeProvider>
      </body>
    </html >
  );
}
