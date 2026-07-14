import Card from "./Card";

function Features() {
  return (
    <div >
      <h2 style={{ textAlign: "center" }}>My Technical Skills</h2>

      <div style={{ display: "flex", gap: "16px", alignItems: "center", justifyContent: "center", flexWrap: "wrap", }}>
        <Card title="Languages" description="C++, Python, JavaScript" />
        <Card title="DataBases" description="MongoDB, SQL" />
        <Card title="Tools" description="Git, Docker, VS Code" />
      </div>
    </div>
  );
}

export default Features;