const Heading = ({ headingText, headingClassnames = '' }) => {
    return (
        <h2 className={`text-3xl font-bold text-center ${headingClassnames}`}>{headingText}</h2>
    )
}

export default Heading