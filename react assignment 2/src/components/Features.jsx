import "../App.css";
import FeatureCard from "./FeatureCard";

const features = [
    {
        number: "01",
        title: "React Components",
        description: "Build reusable pieces of UI using simple React components.",
        important: true
    },
    {
        number: "02",
        title: "JSX",
        description: "Write HTML-like syntax directly inside JavaScript.",
        important: false
    },
    {
        number: "03",
        title: "Props",
        description: "Pass information from one component to another.",
        important: false
    },
    {
        number: "04",
        title: "Conditional Rendering",
        description: "Show different content depending on a condition.",
        important: true
    }
];

function Features() {

    return (
        <section className="Features" id="features">

            <div className="SectionHeading">
                <p className="SmallTitle">WHAT WE LEARN</p>

                <h2>
                    React concepts,
                    <span> made simple.</span>
                </h2>

                <p>
                    This section demonstrates reusable components,
                    arrays, props and list rendering.
                </p>
            </div>

            <div className="CardGrid">

                {features.map((feature) => (
                    <FeatureCard
                        key={feature.number}
                        number={feature.number}
                        title={feature.title}
                        description={feature.description}
                        important={feature.important}
                    />
                ))}

            </div>

        </section>
    );
}

export default Features;