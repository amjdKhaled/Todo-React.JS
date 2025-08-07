import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light", // or 'dark'
    primary: {
      main: "#FBD4FF", 
    },
    secondary: {
      main: "#CD9CFF", 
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
           
        },
      },
    },
  },
});

export default theme;
