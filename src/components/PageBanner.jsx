function PageBanner({ badge, title, text }) {
    return (
        <div className="bg-night py-14">
            <div className="mx-auto max-w-[1200px] px-5">
                {badge && (
                    <span className="mb-3 inline-block rounded-full bg-brand/10 px-4 py-1 text-sm font-semibold text-brand">
                        {badge}
                    </span>
                )}
                <h1 className="text-4xl font-extrabold text-white lg:text-5xl">{title}</h1>
                {text && <p className="mt-2 text-sand">{text}</p>}
            </div>
        </div>
    )
}

export default PageBanner
