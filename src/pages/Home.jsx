import { Link } from 'react-router-dom'

const services = [
    { icon: '⚡', title: 'Tez', text: 'Buyurtma kutib charchatmaydi, o‘zi yetib keladi.' },
    { icon: '🛡️', title: 'Butun', text: 'Nima bersangiz, shu holatda topshiramiz.' },
    { icon: '📍', title: 'Hamma joyga', text: 'Manzilni ayting, qolganini o‘zimiz topamiz.' },
    { icon: '💬', title: 'Aloqada', text: 'Savol bo‘lsa, kechasi ham javob beramiz.' },
]

const steps = [
    { n: '1', title: 'Buyurtma bering', text: 'Nima kerakligini va qayerga ekanini ayting.' },
    { n: '2', title: 'Kuryer yo‘lga chiqadi', text: 'Eng yaqin kuryer buyurtmani oladi.' },
    { n: '3', title: 'Eshikni oching', text: 'Qo‘ng‘iroq bo‘ldi, demak keldi.' },
]

function Home() {
    return (
        <>
            <section className="hero">
                <div className="container hero-inner">
                    <div className="hero-text">
                        <span className="badge">📦 Yuk bormi? Biz tayyormiz</span>
                        <h1>
                            Siz kutasiz, biz <span className="accent">yetkazamiz</span>
                        </h1>
                        <p>
                            Kichik paketdan katta yukkacha. Kuryerlarimiz yo‘lda, siz esa
                            o‘z ishingiz bilan band bo‘laveringiz.
                        </p>
                        <div className="hero-actions">
                            <Link to="/couriers" className="btn btn-primary btn-lg">
                                Kuryerlar bilan tanishing
                            </Link>
                            <Link to="/login" className="btn btn-outline btn-lg">
                                Kirish
                            </Link>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-card">
                            <div className="hero-emoji">🛵</div>
                            <p>Kuryer yo‘lda!</p>
                            <div className="progress"><div className="progress-bar" /></div>
                            <small>Tez orada keladi</small>
                        </div>
                        <div className="float float-1">📦</div>
                        <div className="float float-2">🍕</div>
                        <div className="float float-3">🥤</div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="section-title">Biz haqimizda <span className="accent">qisqacha</span></h2>
                    <div className="grid grid-4">
                        {services.map((s) => (
                            <div className="card" key={s.title}>
                                <div className="card-icon">{s.icon}</div>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <h2 className="section-title">Hammasi uch qadamda</h2>
                    <div className="grid grid-3">
                        {steps.map((s) => (
                            <div className="step" key={s.n}>
                                <div className="step-num">{s.n}</div>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home
