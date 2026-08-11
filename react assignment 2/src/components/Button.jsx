import "../App.css"

function Button ({children, className= ""}){
    return(
        <>
        <button className={`Button ${className}`}>
            {children}
        </button>
        </>
    )
}

export default Button