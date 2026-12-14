
import React from "react";
import "../index.css";

const movieReviews = [
    {
        id: 1,
        title: "War in Ukraine",
        description: "Dr. Gibney discusses several documentaries created by Ukranian and Russian journalists documenting the war in Ukraine and examining its effect through filmmaking.",
        films: [
            "20 Days in Mariupol (2023)",
            "2000 Meters to Andriivka (2025)",
            "Intercepted (2024)",
            "Mr. Nobody Against Putin (2025)",
            "My Undesirable Friends Part 1: Last Air in Moscow (2025)",
        ],
        video: "/WHR-Ukraine.mp4",
    },
    {
        id: 2,
        title: "Israeli-Palestinian Conflict: Part I",
        description: "Dr. Gibney explores the Israeli-Palestinian conflict through four films that examine the experiences of Palestinians and the human consequences of war.",
        films: [ 
            "From Ground Zero (2024)",
            "The Voice of Hind Rajab (2025)",
            "Put Your Soul on Your Hand and Walk (2025)",
            "No Other Land (2025)"
        ],
        video: "/WHR-Palestine-Israel.mp4",
    },
];

function Movie() {
    return (
        <main className="movie-reviews-page">

            <header className="movie-reviews-hero">
                <div className="movie-reviews-hero-inner">
                    <h1>Stories Worth Watching.</h1>

                    <p className="movie-reviews-hero-description">
                        Dr. Mark Gibney reviews of films exploring human rights,
                        social justice, and the human experience.
                    </p>
                </div>
            </header>

            <section className="movie-reviews-content">

                <section className="movie-reviews-featured-section">

                    {movieReviews.map((review) => (
                        <article
                            className="movie-review-card movie-review-card--featured"
                            key={review.id}
                        >

                            <div className="movie-review-poster">
                                <video controls preload="metadata" width="100%">
                                    <source
                                        src={review.video}
                                        type="video/mp4"
                                    />
                                    Your browser does not support video playback.
                                </video>
                            </div>

                            <div className="movie-review-card-content">

                                <h3>{review.title}</h3>

                                <p className="movie-review-description">
                                    {review.description}
                                </p>

                                {review.films && (
                                    <ul>
                                        {review.films.map((film, index) => (
                                            <li key={index}>{film}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                        </article>
                    ))}

                </section>

            </section>

        </main>
    );
}

export default Movie;
