import React from "react";
import "../index.css";

function movie() {
    return (
        <>
            <main className="movie-reviews-page">
                <header className="movie-reviews-hero">
                    <div className="movie-reviews-hero-inner">
                        <h1>Stories Worth Watching.</h1>

                        <p className="movie-reviews-hero-description">
                            Mark Gibney reviews of films exploring human rights,
                            social justice, and the human experience.
                        </p>
                    </div>
                </header>

                <section className="movie-reviews-content">
                    <section className="movie-reviews-featured-section">
                        <div className="movie-reviews-section-heading">
                        </div>

                        <article className="movie-review-card movie-review-card--featured">
                            <a
                                className="movie-review-poster"
                                href="https://example.com"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <img
                                    src="/movie-poster.jpg"
                                    alt="Video of review here"
                                />
                            </a>

                            <div className="movie-review-card-content">
                                <div className="movie-review-meta">
                                     <h3>Review Title</h3>
                                </div>

        
                                <p className="movie-review-details">
                                    <strong>Directed by:</strong> Steven Spielberg (1993)
                                </p>

                                <p className="movie-review-description">
                                    Movie premise here
                                </p>

                                <div className="movie-review-card-footer">
                                    <span className="movie-review-rating">
                                        <span aria-hidden="true">★</span> 5/5
                                    </span>

                                </div>
                            </div>
                        </article>
                    </section>

                </section>
            </main>
        </>
    );
}

export default movie;