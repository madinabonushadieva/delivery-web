import { Link } from 'react-router-dom'
import Button from '@mui/material/Button'

const stats = [
    { value: '12 000+', label: 'Yetkazilgan buyurtma' },
    { value: '98%', label: 'Mamnun mijozlar' },
    { value: '45 daqiqa', label: "O'rtacha yetkazish" },
    { value: '24/7', label: 'Ishlash vaqti' },
]

const services = [
    { icon: '⚡', title: 'Ultra tez', text: "45 daqiqada eshigingizgacha. Buyurtma kutib charchatmaydi." },
    { icon: '🛡️', title: "Xavfsiz va butun", text: "Har bir yuk sug'urtalangan. Nima bersangiz, shu holatda topshiramiz." },
    { icon: '📍', title: 'Hamma joyga', text: "Shahar bo'ylab istalgan manzil. Qolganini o'zimiz topamiz." },
    { icon: '💬', title: 'Jonli aloqa', text: "Buyurtma holati haqida SMS va push-xabarnomalar." },
]

const steps = [
    { n: '01', title: 'Buyurtma bering', text: 'Nima kerakligini, qayerdan va qayerga ekanini belgilang.' },
    { n: '02', title: "Kuryer yo'lga chiqdi", text: 'Eng yaqin, baholangan kuryer buyurtmani qabul qiladi.' },
    { n: '03', title: 'Eshikni oching', text: "Haqiqiy vaqtda kuzating. Qo'ng'iroq bo'ldi — keldi." },
]

const muiContained = {
    borderRadius: '999px',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: 600,
    fontSize: '15px',
    textTransform: 'none',
    px: 4,
    py: 1.5,
    boxShadow: '0 4px 20px rgba(255,107,26,0.35)',
    background: '#ff6b1a',
    '&:hover': {
        background: '#e55a0d',
        boxShadow: '0 6px 24px rgba(255,107,26,0.45)',
    },
}

const muiOutlined = {
    borderRadius: '999px',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: 600,
    fontSize: '15px',
    textTransform: 'none',
    px: 3.5,
    py: 1.3,
    color: '#ff6b1a',
    borderColor: '#ff6b1a',
    borderWidth: '2px',
    '&:hover': {
        background: '#ff6b1a',
        color: '#fff',
        borderColor: '#ff6b1a',
        borderWidth: '2px',
    },
}

function Home() {
    return (
        <>
            {/* ── HERO ─────────────────────────────────────────── */}
            <section className="relative overflow-hidden bg-night py-24 lg:py-32">
                {/* fon doiralar */}
                <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -right-20 h-[400px] w-[400px] rounded-full bg-brand/5 blur-3xl" />

                <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
                            🚀 O'zbekiston №1 yetkazish xizmati
                        </span>
                        <h1 className="mb-5 text-5xl font-extrabold leading-[1.1] tracking-tight text-white lg:text-6xl">
                            Tez, xavfsiz va <br />
                            <span className="bg-gradient-to-r from-brand to-orange-400 bg-clip-text text-transparent">
                                ishonchli yetkazish
                            </span>
                        </h1>
                        <p className="mb-8 max-w-[480px] text-lg leading-relaxed text-sand">
                            Kichik paketdan katta yukkacha. Kuryerlarimiz yo'lda —
                            siz esa o'z ishingiz bilan band bo'laveringiz.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Button component={Link} to="/couriers" variant="contained" sx={muiContained}>
                                Kuryerlarni ko'rish
                            </Button>
                            <Button component={Link} to="/login" variant="outlined" sx={muiOutlined}>
                                Hisob ochish
                            </Button>
                        </div>
                    </div>

                    {/* tracking karta */}
                    <div className="relative flex justify-center">
                        <div className="animate-bob w-[300px] rounded-3xl bg-white/5 p-6 shadow-2xl backdrop-blur-sm ring-1 ring-white/10">
                            <div className="mb-5 flex items-center justify-between">
                                <span className="text-sm font-semibold text-white">Jonli kuzatuv</span>
                                <span className="flex items-center gap-1.5 rounded-full bg-green-500/20 px-2.5 py-1 text-xs font-semibold text-green-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                                    Yo'lda
                                </span>
                            </div>

                            <div className="mb-5 flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-2xl shadow-lg">
                                    🛵
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Ali Valiyev</p>
                                    <p className="text-xs text-sand">⭐ 4.9 · 230 yetkazish</p>
                                </div>
                            </div>

                            <div className="mb-3 h-2 overflow-hidden rounded-full bg-white/10">
                                <div className="progress-bar-anim h-full rounded-full bg-gradient-to-r from-brand to-orange-400" />
                            </div>
                            <div className="flex justify-between text-xs text-sand">
                                <span>Yig'ilmoqda</span>
                                <span className="text-white font-medium">~12 daqiqa</span>
                                <span>Yetkazildi</span>
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-2.5">
                                <div className="rounded-xl bg-white/10 p-3 text-center">
                                    <p className="text-lg font-bold text-white">3.2 km</p>
                                    <p className="text-xs text-sand">Masofa</p>
                                </div>
                                <div className="rounded-xl bg-white/10 p-3 text-center">
                                    <p className="text-lg font-bold text-white">12 min</p>
                                    <p className="text-xs text-sand">Vaqt</p>
                                </div>
                            </div>
                        </div>

                        <span className="animate-bob-1 absolute -right-2 -top-4 text-4xl drop-shadow-xl">📦</span>
                        <span className="animate-bob-2 absolute -left-4 bottom-8 text-4xl drop-shadow-xl">🍕</span>
                        <span className="animate-bob-3 absolute -bottom-4 right-8 text-4xl drop-shadow-xl">🥤</span>
                    </div>
                </div>
            </section>

            {/* ── STATISTIKA ───────────────────────────────────── */}
            <section className="border-b border-line bg-white py-10">
                <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-5 lg:grid-cols-4">
                    {stats.map((s) => (
                        <div key={s.label} className="text-center">
                            <p className="text-3xl font-extrabold text-brand">{s.value}</p>
                            <p className="mt-1 text-sm text-muted">{s.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── XIZMATLAR ────────────────────────────────────── */}
            <section className="py-20">
                <div className="mx-auto max-w-[1200px] px-5">
                    <div className="mb-12 text-center">
                        <span className="mb-3 inline-block rounded-full bg-soft px-4 py-1 text-sm font-semibold text-brand">
                            Nima uchun biz?
                        </span>
                        <h2 className="text-4xl font-extrabold tracking-tight text-night">
                            Bizning afzalliklarimiz
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {services.map((s) => (
                            <div
                                key={s.title}
                                className="group rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-brand/30 hover:shadow-[0_16px_40px_rgba(255,107,26,0.12)]"
                            >
                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-soft text-3xl transition-all duration-300 group-hover:bg-brand group-hover:shadow-lg">
                                    {s.icon}
                                </div>
                                <h3 className="mb-2 text-lg font-bold text-night">{s.title}</h3>
                                <p className="text-sm leading-relaxed text-muted">{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── QANDAY ISHLAYDI ──────────────────────────────── */}
            <section className="bg-night py-20">
                <div className="mx-auto max-w-[1200px] px-5">
                    <div className="mb-12 text-center">
                        <span className="mb-3 inline-block rounded-full bg-brand/10 px-4 py-1 text-sm font-semibold text-brand">
                            Jarayon
                        </span>
                        <h2 className="text-4xl font-extrabold tracking-tight text-white">
                            Qanday ishlaydi?
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {steps.map((s, i) => (
                            <div
                                key={s.n}
                                className="relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
                            >
                                {i < steps.length - 1 && (
                                    <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-2xl text-brand/50 md:block">
                                        →
                                    </div>
                                )}
                                <span className="mb-4 block text-5xl font-extrabold text-brand/20">
                                    {s.n}
                                </span>
                                <h3 className="mb-2 text-xl font-bold text-white">{s.title}</h3>
                                <p className="text-sm leading-relaxed text-sand">{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA BANNER ───────────────────────────────────── */}
            <section className="bg-gradient-to-r from-brand to-brand-dark py-16">
                <div className="mx-auto max-w-[1200px] px-5 text-center">
                    <h2 className="mb-3 text-4xl font-extrabold text-white">
                        Buyurtma berishga tayyormisiz?
                    </h2>
                    <p className="mb-8 text-lg text-white/80">
                        Hoziroq ro'yxatdan o'ting va birinchi yetkazishda 20% chegirma oling.
                    </p>
                    <Button
                        component={Link}
                        to="/login"
                        variant="contained"
                        sx={{
                            borderRadius: '999px',
                            fontFamily: 'Poppins, sans-serif',
                            fontWeight: 700,
                            fontSize: '16px',
                            textTransform: 'none',
                            px: 5,
                            py: 1.75,
                            background: '#fff',
                            color: '#ff6b1a',
                            boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
                            '&:hover': {
                                background: '#fff3ea',
                                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                            },
                        }}
                    >
                        Bepul ro'yxatdan o'tish →
                    </Button>
                </div>
            </section>
        </>
    )
}

export default Home
