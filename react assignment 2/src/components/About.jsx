import "../App.css";

function About() {

    const completed = true;

    function getMessage() {
        if (completed) {
            return "Learning journey in progress";
        } else {
            return "Start your React journey";
        }
    }

    return (
        <>
            <section className="About" id="about">

                <div className="AboutText">

                    <p className="SmallTitle">ABOUT THIS PROJECT</p>

                    <h2>
                        A small project with
                        <span> big concepts.</span>
                    </h2>

                    <p>
                        This application was created to practice the
                        fundamentals of React. Every section is built
                        using separate and reusable components.
                    </p>

                    <p className="Status">
                        {getMessage()}
                    </p>

                </div>

                <div className="AboutBox">

                    <h3>React Status</h3>

                    <p>
                        {completed
                            ? "✓ Project is completed"
                            : "○ Project is still in progress"}
                    </p>

                    {completed && (
                        <span className="Success">
                            Ready to explore
                        </span>
                    )}

                </div>

            </section>
        </>
    );
}

export default About;