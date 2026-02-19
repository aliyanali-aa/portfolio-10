const Hero = () => {
    return (
        <section id="home" className="py-5" style={{ backgroundColor: "#101318" }}>
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-md-6 text-center text-md-start">
                        <h1 className="fw-bold text-white">Hi, I'm Aliyan</h1>
                        <h4 className="text-primary">Frontend Developer</h4>
                        <p className="mt-3 text-white">
                            I build modern and responsive web applications using React JS and Bootstrap.
                        </p>
                        <a href="#" className="btn btn-primary me-2">Download CV</a>
                        <a href="#contact" className="btn btn-outline-primary">Contact Me</a>
                    </div>

                    <div className="col-md-6 text-center mt-4 mt-md-0">
                        <img
                            src="https://res.cloudinary.com/doqmsevfm/image/upload/v1770582016/aliyan-png_bkezik.png"
                            alt="profile"
                            className="rounded-circle shadow"
                            style={{ width: "320px", height: "400px", objectFit: "cover" }}
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
