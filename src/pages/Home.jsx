import { Link } from 'react-router-dom'
import Button from '@mui/material/Button'
import {
    ArrowRight,
    Bike,
    CupSoda,
    MapPin,
    MessageCircle,
    Package,
    Pizza,
    Rocket,
    ShieldCheck,
    Star,
    Zap,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const serviceIcons = [Zap, ShieldCheck, MapPin, MessageCircle]
const stepNums = ['01', '02', '03']

function Home() {
    const { t } = useTranslation()

    const stats = t('home.stats', { returnObjects: true })
    const services = t('home.services', { returnObjects: true })
    const steps = t('home.steps', { returnObjects: true })

    const sectionBadge = 'mb-3 inline-block rounded-full px-4 py-1 text-sm font-semibold text-brand'

    return (
        <>
            {/* HERO */}
            <section className="relative overflow-hidden bg-night py-24 lg:py-32">
                <div className="pointer-events-none absolute -left-40 -top-40 size-[500px] rounded-full bg-brand/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -right-20 size-[400px] rounded-full bg-brand/5 blur-3xl" />

                <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
                            <Rocket className="size-4" /> {t('home.heroBadge')}
                        </span>
                        <h1 className="mb-5 text-5xl font-extrabold leading-[1.1] tracking-tight text-white lg:text-6xl">
                            {t('home.heroTitle1')} <br />
                            <span className="bg-gradient-to-r from-brand to-orange-400 bg-clip-text text-transparent">
                                {t('home.heroTitle2')}
                            </span>
                        </h1>
                        <p className="mb-8 max-w-[480px] text-lg leading-relaxed text-sand">
                            {t('home.heroText')}
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Button component={Link} to="/couriers" variant="contained" size="large">
                                {t('home.viewCouriers')}
                            </Button>
                            <Button
                                component={Link}
                                to="/login"
                                variant="outlined"
                                size="large"
                                className="border-brand text-brand hover:bg-brand hover:text-white"
                            >
                                {t('home.createAccount')}
                            </Button>
                        </div>
                    </div>

                    {/* tracking karta */}
                    <div className="relative flex justify-center">
                        <div className="w-[300px] animate-bob rounded-3xl bg-white/5 p-6 shadow-2xl ring-1 ring-white/10 backdrop-blur-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <span className="text-sm font-semibold text-white">{t('home.trackingTitle')}</span>
                                <span className="flex items-center gap-1.5 rounded-full bg-green-500/20 px-2.5 py-1 text-xs font-semibold text-green-400">
                                    <span className="size-1.5 rounded-full bg-green-400" />
                                    {t('home.trackingStatus')}
                                </span>
                            </div>

                            <div className="mb-5 flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                                <div className="flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-lg">
                                    <Bike className="size-6" />
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Ali Valiyev</p>
                                    <p className="flex items-center gap-1 text-xs text-sand">
                                        <Star className="size-3 fill-brand text-brand" /> 4.9 · {t('home.trackingDeliveries')}
                                    </p>
                                </div>
                            </div>

                            <div className="mb-3 h-2 overflow-hidden rounded-full bg-white/10">
                                <div className="h-full animate-progress rounded-full bg-gradient-to-r from-brand to-orange-400" />
                            </div>
                            <div className="flex justify-between text-xs text-sand">
                                <span>{t('home.trackingCollecting')}</span>
                                <span className="font-medium text-white">{t('home.trackingEta')}</span>
                                <span>{t('home.trackingDelivered')}</span>
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-2.5">
                                <div className="rounded-xl bg-white/10 p-3 text-center">
                                    <p className="text-lg font-bold text-white">3.2 km</p>
                                    <p className="text-xs text-sand">{t('home.trackingDistance')}</p>
                                </div>
                                <div className="rounded-xl bg-white/10 p-3 text-center">
                                    <p className="text-lg font-bold text-white">12 min</p>
                                    <p className="text-xs text-sand">{t('home.trackingTime')}</p>
                                </div>
                            </div>
                        </div>

                        <Package className="absolute -right-2 -top-4 size-10 animate-bob text-brand [animation-delay:0.3s]" aria-hidden />
                        <Pizza className="absolute -left-4 bottom-8 size-10 animate-bob text-orange-300 [animation-delay:0.8s]" aria-hidden />
                        <CupSoda className="absolute -bottom-4 right-8 size-10 animate-bob text-sand [animation-delay:1.2s]" aria-hidden />
                    </div>
                </div>
            </section>

            {/* STATISTIKA */}
            <section className="border-b border-line bg-white py-10">
                <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-5 lg:grid-cols-4">
                    {stats.map((s) => (
                        <div key={s.label} className="text-center">
                            <p className="text-3xl font-extrabold text-brand">{s.value}</p>
                            <p className="mt-1 text-sm text-subtle">{s.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* XIZMATLAR */}
            <section className="py-20">
                <div className="mx-auto max-w-[1200px] px-5">
                    <div className="mb-12 text-center">
                        <span className={`${sectionBadge} bg-soft`}>{t('home.whyBadge')}</span>
                        <h2 className="text-4xl font-extrabold tracking-tight text-night">
                            {t('home.whyTitle')}
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {services.map((s, i) => {
                            const Icon = serviceIcons[i]
                            return (
                                <div
                                    key={s.title}
                                    className="group rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10"
                                >
                                    <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-soft text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white group-hover:shadow-lg">
                                        <Icon className="size-7" />
                                    </div>
                                    <h3 className="mb-2 text-lg font-bold text-night">{s.title}</h3>
                                    <p className="text-sm leading-relaxed text-subtle">{s.text}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* QANDAY ISHLAYDI */}
            <section className="bg-night py-20">
                <div className="mx-auto max-w-[1200px] px-5">
                    <div className="mb-12 text-center">
                        <span className={`${sectionBadge} bg-brand/10`}>{t('home.howBadge')}</span>
                        <h2 className="text-4xl font-extrabold tracking-tight text-white">
                            {t('home.howTitle')}
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {steps.map((s, i) => (
                            <div key={stepNums[i]} className="relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                                {i < steps.length - 1 && (
                                    <ArrowRight className="absolute -right-4 top-1/2 hidden size-6 -translate-y-1/2 text-brand/50 md:block" aria-hidden />
                                )}
                                <span className="mb-4 block text-5xl font-extrabold text-brand/20">{stepNums[i]}</span>
                                <h3 className="mb-2 text-xl font-bold text-white">{s.title}</h3>
                                <p className="text-sm leading-relaxed text-sand">{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-gradient-to-r from-brand to-brand-dark py-16">
                <div className="mx-auto max-w-[1200px] px-5 text-center">
                    <h2 className="mb-3 text-4xl font-extrabold text-white">{t('home.ctaTitle')}</h2>
                    <p className="mb-8 text-lg text-white/80">{t('home.ctaText')}</p>
                    <Button
                        component={Link}
                        to="/login"
                        variant="contained"
                        size="large"
                        endIcon={<ArrowRight className="size-5" />}
                        className="bg-white text-brand shadow-xl hover:bg-tint"
                    >
                        {t('home.ctaBtn')}
                    </Button>
                </div>
            </section>
        </>
    )
}

export default Home
