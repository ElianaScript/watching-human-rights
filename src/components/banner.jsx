
import "./banner.css";

export default function Banner() {
    return (
        <header className="banner">
            <a href="/" className="banner-brand">
                <span className="banner-brand-title">
                    Watching Human Rights
                </span>
            </a>

            <nav className="banner-nav">
                <a href="/">Home</a>
                <a href="/interviews">Interviews</a>
                <a href="/movie">Movie Reviews</a>
            </nav>
        </header>
    );
}
