import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import GlobalStyles from '@mui/material/GlobalStyles'
import { AuthProvider } from './auth.jsx'
import App from './App.jsx'
import theme from './theme.js'
import './index.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {/* enableCssLayer: MUI stillari `mui` layerga tushadi, Tailwind utility klasslari ularni bemalol bosib o'ta oladi */}
        <StyledEngineProvider enableCssLayer>
            <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
            <ThemeProvider theme={theme}>
                <BrowserRouter>
                    <AuthProvider>
                        <App />
                    </AuthProvider>
                </BrowserRouter>
            </ThemeProvider>
        </StyledEngineProvider>
    </StrictMode>
)
