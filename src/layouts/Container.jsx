const Container = ({ children, containerClassNames = '', firstDivClassNames = '' }) => {
    return (
        <section className={`py-16 px-4 ${containerClassNames}`}>
            <div className={`max-w-6xl mx-auto ${firstDivClassNames}`}>
                {children}
            </div>
        </section>
    )
}

export default Container