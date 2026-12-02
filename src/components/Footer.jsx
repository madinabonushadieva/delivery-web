import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Logo from './Logo.jsx'

function Footer() {
    const { t } = useTranslation()

    const pages = [
        { to: '/', label: t('nav.home') },
        { to: '/couriers', label: t('nav.couriers') },
        { to: '/login', label: t('nav.login') },
    ]

    const headingCls = 'mb-4 text-sm font-bold uppercase tracking-wider text-white'

    return (
        <footer className="border-t border-white/10 bg-night">
            <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <Logo textClassName="text-white" />
                    <p className="mt-4 text-sm leading-relaxed text-sand">
                        {t('footer.desc')}
                    </p>
                </div>

                <div>
                    <h4 className={headingCls}>{t('footer.pages')}</h4>
                    <ul className="space-y-2.5 text-sm">
                        {pages.map((p) => (
                            <li key={p.to}>
                                <Link to={p.to} className="text-sand transition-colors hover:text-brand">
                                    {p.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className={headingCls}>{t('footer.services')}</h4>
                    <ul className="space-y-2.5 text-sm text-sand">
                        <li>{t('footer.fast')}</li>
                        <li>{t('footer.courier')}</li>
                        <li>{t('footer.support')}</li>
                    </ul>
                </div>

                <div>
                    <h4 className={headingCls}>{t('footer.contact')}</h4>
                    <ul className="space-y-2.5 text-sm text-sand">
                        <li className="flex items-center gap-2"><Phone className="size-4" /> +998 90 123 45 67</li>
                        <li className="flex items-center gap-2"><Mail className="size-4" /> info@delivery.uz</li>
                        <li className="flex items-center gap-2"><MapPin className="size-4" /> {t('footer.address')}</li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10 py-6 text-center text-sm text-sand/70">
                © {new Date().getFullYear()} Delivery. {t('footer.rights')}
            </div>
        </footer>
    )
}

export default Footer
