const Biography = ({ imageUrl }) => {
  return (
    <div className="container biography">
      <div className="banner">
        <img src={imageUrl} alt="whoweare" />
      </div>
      <div className="banner">
        <p>Biography</p>
        <h3>Who We Are</h3>
        <p>
          ZeeCare Medical Institute was established over 36 years ago and has
          been a cornerstone in the healthcare community ever since. We are
          dedicated to providing comprehensive healthcare services with
          compassion and expertise. Our team of skilled professionals is
          committed to delivering personalized care tailored to each
          patient&apos;s needs. At ZeeCare, we prioritize your well-being,
          ensuring a harmonious journey towards optimal health and wellness.
        </p>
        <p>
          Throughout our extensive history, we have continually embraced the
          latest advancements in medical technology and practices. Our
          state-of-the-art facility is equipped to offer a wide range of
          services, including preventive care, diagnostic evaluations, and
          specialized treatments. We pride ourselves on our ability to adapt
          and innovate, providing the highest quality care to our patients.
        </p>
        <p>
          Our commitment extends beyond just medical treatments; we focus on
          creating a supportive and empathetic environment for all who walk
          through our doors. Our team works collaboratively to ensure that
          every patient receives comprehensive and attentive care, addressing
          their unique needs and concerns.
        </p>
        <p>
          At ZeeCare Medical Institute, we are proud of our long-standing
          tradition of excellence and look forward to continuing to serve our
          community with dedication and care. We are here to support your
          health and wellness journey every step of the way.
        </p>
      </div>
    </div>
  );
};

export default Biography;
