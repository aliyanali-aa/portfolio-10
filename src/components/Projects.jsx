const Projects = () => {
    return (
        <section id="projects" className="py-5" style={{ backgroundColor: "#0c0e12" }}>
            <div className="container">
                <h2 className="text-center fw-bold mb-4 text-white">Projects</h2>

                <div className="row">
                    {[1, 2, 3].map((project) => (
                        <div className="col-md-4 mb-4" key={project}>
                            <div className="card shadow-sm bg-dark">
                                {/* <img
                                    src="https://via.placeholder.com/400x250"
                                    className="card-img-top"
                                    alt="project"
                                /> */}
                                <div className="card-body">
                                    <h5 className="card-title text-white">Project {project}</h5>
                                    <p className="card-text text-white">
                                        Short description of the project.
                                    </p>
                                    <a href="#" className="btn btn-primary btn-sm me-2 text-white">Live</a>
                                    <a href="#" className="btn btn-outline-dark btn-sm text-white">GitHub</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Projects;
