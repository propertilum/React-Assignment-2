import "../App.css";

const services = [
    "Reusable Components",
    "Clean JSX Structure",
    "Simple Styling",
    "Responsive Layout"
];

function Services() {

    return (
        <section className="Services">

            <div className="SectionHeading">

                <p className="SmallTitle">WHAT WE OFFER</p>

                <h2>
                    Simple tools for
                    <span> better development.</span>
                </h2>

            </div>

            <div className="ServiceList">

                {services.map((service, index) => (
                    <div className="ServiceItem" key={service}>

                        <span>0{index + 1}</span>

                        <h3>{service}</h3>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Services;