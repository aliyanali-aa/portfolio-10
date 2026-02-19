const Contact = () => {
    return (
        <section id="contact" className="py-5" style={{ backgroundColor: "#101318" }}>
            <div className="container">
                <h2 className="text-center fw-bold mb-4 text-white">Contact Me</h2>

                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <form>
                            <input type="text" placeholder="Your Name" className="form-control mb-3" />
                            <input type="email" placeholder="Your Email" className="form-control mb-3" />
                            <textarea placeholder="Your Message" className="form-control mb-3" rows="4"></textarea>
                            <button className="btn btn-primary w-100">Send Message</button>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Contact;
