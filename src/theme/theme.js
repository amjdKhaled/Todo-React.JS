import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light", // or 'dark'
    primary: {
      main: "#FBD4FF", // blue
    },
    secondary: {
      main: "#CD9CFF", // pink
    },
    background: {
      default: "#DAE0FF", // page background
      paper: "#AD9CFF ", // card background
    },
  },
  typography: {
    fontFamily: "FiraSans",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "12px", // rounded buttons
        },
      },
    },
  },
});

export default theme;
