import { createTheme } from '@mui/material/styles'

/*
 * Material UI temasi. Ranglar index.css dagi CSS o'zgaruvchilariga (var(--brand) ...)
 * ulangan, shuning uchun Tailwind, shadcn/ui va MUI bir xil paletdan foydalanadi.
 * Faqat `palette` hex talab qiladi (MUI kontrast hisoblaydi).
 */
const theme = createTheme({
    palette: {
        primary: { main: '#ff6b1a', dark: '#e55a0d', contrastText: '#ffffff' },
        error: { main: '#e53935' },
        text: { primary: '#3a3a4f', secondary: '#7a7a90' },
    },
    shape: { borderRadius: 12 },
    typography: {
        fontFamily: "'Poppins', ui-sans-serif, system-ui, sans-serif",
        button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: { borderRadius: 999 },
                containedPrimary: {
                    boxShadow: '0 4px 16px color-mix(in srgb, var(--brand) 30%, transparent)',
                    '&:hover': {
                        boxShadow: '0 6px 20px color-mix(in srgb, var(--brand) 40%, transparent)',
                    },
                },
                outlined: { borderWidth: 2, '&:hover': { borderWidth: 2 } },
            },
        },
        MuiTextField: {
            defaultProps: { fullWidth: true, size: 'small' },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    backgroundColor: 'var(--cream)',
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderWidth: 2,
                        borderColor: 'var(--line)',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--sand)' },
                },
            },
        },
        MuiAlert: {
            styleOverrides: { root: { borderRadius: 12 } },
        },
    },
})

export default theme
