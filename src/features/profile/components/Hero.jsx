import me from '../../../assets/me.jpeg'

const Hero = () => {
  return (
    <div className="hero" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "40px" }}>
      
      <div className="left">
        <h1>YOOO!!! It's Adi Here</h1>
        <p>Hi, I'm Aditya Yadav

A passionate Computer Science Engineering** student who enjoys turning ideas into real-world applications. I love solving problems through code, building modern web applications, and exploring AI technologies. Currently focused on <b>C++</b>, <b>Data Structures & Algorithms</b>, <b>React</b>, and <b>Python</b>, I'm always learning, building, and striving to become a better software developer.</p>
        <button>Explore Me</button>
      </div>
      <div className="right">
        <img src={me} alt="Profile" />
      </div>
        
    </div>
  )
}

export default Hero