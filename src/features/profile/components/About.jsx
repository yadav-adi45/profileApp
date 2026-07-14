const About = () => {
  return (
    <section id="project-sec" className="project-sec">
      <div className="project-sec__header">
        <h2>Project Description</h2>
        <p className="project-sec__intro">
          A quick look at the ideas I built while learning and practicing frontend development.
        </p>
      </div>

      <div className="project-sec__grid">
        <article className="project-card">
          <h3>SafeWay</h3>
          <p>
            A platform that suggests better routes through polluted or damaged roads using AI guidance.
          </p>
        </article>

        <article className="project-card">
          <h3>FixFair</h3>
          <p>
            A support platform that gives repair advice for damaged devices and helps users choose the right shop.
          </p>
        </article>
      </div>
    </section>
  )
}

export default About
