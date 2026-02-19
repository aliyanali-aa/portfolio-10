const About = () => {
    return (
        <section id="about" className="py-5">
            <div className="container">
                <h2 className="text-center fw-bold mb-4 text-white">About Me</h2>
                <hr className="w-100 mx-auto text-white" />
                <div className="row align-items-center mt-5">

                    <div className="col-md-6">
                        <img
                            src="https://miro.medium.com/v2/resize:fit:1400/1*KnV1cBSw-kWyh7Y6XEEzrA.jpeg"
                            alt="about"
                            className="img-fluid rounded shadow"
                            height="300"
                            width="300"
                        />
                    </div>

                    <div className="col-md-6 mt-4 mt-md-0">
                        <p className="text-secondary">
                            I am a passionate frontend developer who loves creating clean and user-friendly designs.
                            I specialize in React JS, Bootstrap, and modern UI development.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
