import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="border-t border-white/10 bg-night">
            <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">

                <div>
                    <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-xl">
                            🛵
                        </span>
                        <span className="text-xl font-extrabold tracking-tight text-white">Delivery</span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-sand">
                        O'zbekistondagi eng tez yetkazish xizmati. Siz kutasiz, biz
                        yetkazamiz.
                    </p>
                </div>

                <div>
                    <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                        Sahifalar
                    </h4>
                    <ul className="space-y-2.5 text-sm">
                        <li>
                            <Link to="/" className="text-sand transition-colors hover:text-brand">
                                Bosh sahifa
                            </Link>
                        </li>
                        <li>
                            <Link to="/couriers" className="text-sand transition-colors hover:text-brand">
                                Kuryerlar
                            </Link>
                        </li>
                        <li>
                            <Link to="/login" className="text-sand transition-colors hover:text-brand">
                                Kirish
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                        Xizmatlar
                    </h4>
                    <ul className="space-y-2.5 text-sm text-sand">
                        <li>Tez yetkazish</li>
                        <li>Kuryer xizmati</li>
                        <li>24/7 qo'llab-quvvatlash</li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                        Aloqa
                    </h4>
                    <ul className="space-y-2.5 text-sm text-sand">
                        <li>📞 +998 90 123 45 67</li>
                        <li>✉️ info@delivery.uz</li>
                        <li>📍 Toshkent, O'zbekiston</li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10 py-6 text-center text-sm text-sand/70">
                © 2026 Delivery. Barcha huquqlar himoyalangan.
            </div>
        </footer>
    )
}

export default Footer
