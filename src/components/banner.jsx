import "./banner.css";

export default function Banner() {
    return (
        <header className="banner">
            <nav className="banner-nav">
                <a href="/">Home</a>
                <a href="/interviews">Interviews</a>
                <a href="/movie">Movie Reviews</a>
            </nav>
        </header>
    )
}