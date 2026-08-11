import "../App.css";

function FeatureCard({ number, title, description, important }) {

    return (
        <div className={important ? "FeatureCard important" : "FeatureCard"}>

            <div className="CardNumber">
                {number}
            </div>

            <h3>{title}</h3>

            <p>{description}</p>

            {important && (
                <span className="Important">
                    Important
                </span>
            )}

        </div>
    );
}

export default FeatureCard;