import "../App.css";

function Hero() {
    return (
        <>
            <section className="Hero">
                <div className="HeroContent">

                    <p className="HeroTag">WELCOME TO REACTX</p>

                    <h1>
                        Build Better.
                        <span> Learn Smarter.</span>
                    </h1>

                    <p className="HeroText">
                        A simple React application built to demonstrate
                        components, JSX, props, lists, styling and
                        conditional rendering.
                    </p>

                    <div className="HeroButtons">
                        <a href="#features" className="PrimaryBtn">
                            Explore Features
                        </a>

                        <a href="#about" className="SecondaryBtn">
                            Learn More
                        </a>
                    </div>

                </div>
            </section>
        </>
    );
}

export default Hero;