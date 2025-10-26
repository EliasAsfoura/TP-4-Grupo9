import "../../../Styles/RegistrarAlumnoStyles.css"

const BoxRegistrarAlumno = () => {
    return (
        <div className="registro-container">
            <h2>Registro de Alumnos</h2>

            <form className="registro-form">
                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre completo"
                    className="registro-input"
                />

                <input
                    type="number"
                    name="dni"
                    placeholder="DNI"
                    className="registro-input"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Correo electrónico"
                    className="registro-input"
                />

                <input
                    type="text"
                    name="telefono"
                    placeholder="Teléfono"
                    className="registro-input"
                />

                <button type="submit" className="registro-button">
                    Registrar
                </button>
            </form>
        </div>
    );
};

export default BoxRegistrarAlumno;