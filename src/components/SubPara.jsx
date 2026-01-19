const SubPara = ({ subParaText, subParaClasses = '' }) => {
    return (
        <p className={`text-gray-600 text-center max-w-2xl mx-auto ${subParaClasses}`}>
            {subParaText}
        </p>
    )
}

export default SubPara