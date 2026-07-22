function PageHeader({
    title,
    description,
    buttonText,
    onButtonClick
}) {

    return (
        <div className="page-header">

            <div>

                <h2>{title}</h2>

                <p>{description}</p>

            </div>

            {buttonText && (

                <button
                    className="primary-btn"
                    onClick={onButtonClick}
                >
                    {buttonText}
                </button>

            )}

        </div>
    );

}

export default PageHeader;