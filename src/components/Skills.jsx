const Skills = () => {
    return (
        <section id="skills" className="py-5" style={{ backgroundColor: "#101318" }}>
            <div className="container">
                <h2 className="text-center fw-bold mb-4 text-white">Skills</h2>
                <div className="row">
                    {["HTML", "CSS", "JavaScript", "React JS", "Bootstrap"].map((skill, index) => (
                        <div className="col-md-4 mb-3" key={index}>
                            <div className="card shadow-sm p-3 text-center bg-dark">
                                <h5 className="text-white">{skill}</h5>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Skills;
