
import React from "react";
import "../index.css";

const otherBooks = [
    {
        title: "The Politics of Human Rights: The Quest for Dignity",
        image: "/politics-of-human-rights.jpg",
        link: "https://www.goodreads.com/book/show/5248103-the-politics-of-human-rights",
    },
    {
        title: "The Role of Networks in Advancing Human Rights: Making Human Connections",
        image: "/role-of-networks.png",
        link: "https://books.google.com/books/about/The_Role_of_Networks_in_Advancing_Human.html?id=F7yREQAAQBAJ&source=kp_book_description",
    },
    {
        title: "Watching Human Rights: The 101 Best Films",
        image: "/watching-human-rights.jpg",
        link: "https://www.goodreads.com/book/show/16694104-watching-human-rights",
    },
    {
        title: "The Routledge Handbook on Extraterritorial Human Rights Obligations",
        image: "/routledge.jpg",
        link: "https://www.routledge.com/The-Routledge-Handbook-on-Extraterritorial-Human-Rights-Obligations/Gibney-Turkelli-Krajewski-Vandenhole/p/book/9780367546571",
    }
];

function Home() {
    return (
        <main className="home">

            <section className="home-hero">
                <div className="home-hero-inner">

                    <div className="home-hero-content">

                        <p className="home-eyebrow">
                            EXPLORING THE INTERSECTION OF
                            FILM &amp; HUMAN RIGHTS
                        </p>

                        <h1>
                            The stories
                            <em> we watch.</em>
                            <br />
                            The rights
                            <em> we defend.</em>
                        </h1>

                        <div className="home-hero-line"></div>

                        <p className="home-hero-description">
                            Explore films, scholarship, and conversations
                            examining human rights and the questions that
                            shape our understanding of justice.
                        </p>

                        <a
                            href="#featured-book"
                            className="home-hero-link"
                        >
                            EXPLORE DR. MARK GIBNEY'S MOST RECENT PUBLICATION
                            <span>→</span>
                        </a>

                    </div>

                    <div className="home-hero-cover">
                        <div className="home-cover-decoration"></div>

                        <img
                            src="/new-book-cover.jpg"
                            alt="Cover of the featured book"
                            className="home-book-cover"
                        />

                        <p className="home-cover-caption">
                        </p>
                    </div>

                </div>
            </section>


            <section
                className="home-featured-book"
                id="featured-book"
            >
                <div className="home-section-inner">

                    <div className="home-section-heading">
                        <p className="home-eyebrow">THE FEATURED WORK</p>
                        <h2>A Closer Look</h2>
                    </div>

                    <p className="home-book-description">
                        Description of book -- central themes --
                        what is included in the book.
                    </p>

                    <blockquote className="home-quote">
                        <span className="home-quote-mark">“</span>

                        <p>
                            Compelling quote from book
                        </p>

                        <cite>
                            — From <em>Watching Human Rights</em>
                        </cite>
                    </blockquote>

                </div>
            </section>


            <section className="home-author">
                <div className="home-author-inner">

                    <div className="home-author-image-wrap">
                        <img
                            src="/Mark-Gibney-Headshot.jpg"
                            alt="Dr. Mark Gibney"
                            className="home-author-image"
                        />
                        <div className="home-author-image-accent"></div>
                    </div>

                    <div className="home-author-content">

                        <h2>About the Author</h2>

                        <h3 className="home-author-name">
                            Dr. Mark Gibney
                        </h3>

                        <p>
                            Mark Gibney is the Carol G. Belk Distinguished
                            Professor at UNC Asheville and an Affiliated
                            Professor at the Raoul Wallenberg Institute
                            in Lund, Sweden. He is also a member of the
                            Economic and Social Rights Group (ESRG),
                            Human Rights Center at the University of
                            Connecticut.

                            Since 1984, Gibney has directed the
                            <a href="https://www.politicalterrorscale.org">
                                {" "}Political Terror Scale (PTS)
                            </a>,
                            which measures levels of physical integrity
                            violations in more than 185 countries.

                            Professor Gibney is also one of the founding
                            members of the
                            <a href="https://www.etoconsortium.org">
                                {" "}Extraterritorial Obligations (ETO)
                                Human Rights Consortium
                            </a>,
                            which in November 2011 produced the Maastricht
                            Principles on Extraterritorial Obligations
                            of States in the area of Economic, Social
                            and Cultural Rights.
                        </p>

                    </div>

                </div>
            </section>

            <section className="home-publications">

                <div className="home-publications-heading">
                    <p className="home-eyebrow">
                        RESEARCH &amp; SCHOLARSHIP
                    </p>

                    <h2>More From the Author</h2>

                    <p>
                        Explore additional publications and research
                        examining human rights and international law.
                    </p>
                </div>

                <div className="home-books-grid">

                    {otherBooks.map((book, index) => (
                        <a
                            href={book.link}
                            className="home-book-card"
                            key={index}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <div className="home-book-card-image">
                                <img
                                    src={book.image}
                                    alt={`Cover of ${book.title}`}
                                />
                            </div>

                            <h3>{book.title}</h3>

                            <span className="home-book-card-link">
                                VIEW PUBLICATION →
                            </span>
                        </a>
                    ))}

                </div>

            </section>

        </main>
    );
}

export default Home;
