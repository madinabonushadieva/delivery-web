import { Link } from 'react-router-dom'
import Button from '@mui/material/Button'
import { useTranslation } from 'react-i18next'

function NotFound() {
    const { t } = useTranslation()
    return (
        <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-5 text-center">
            <p className="text-7xl font-extrabold text-brand">404</p>
            <h1 className="text-2xl font-bold text-night">{t('notfound.title')}</h1>
            <p className="text-subtle">{t('notfound.text')}</p>
            <Button variant="contained" component={Link} to="/">
                {t('notfound.back')}
            </Button>
        </section>
    )
}

export default NotFound
