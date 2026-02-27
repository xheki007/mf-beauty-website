import Header from "./components/Header";

export default function Home() {

  return (

    <main>

      <Header />

      <div style={{
        minHeight: "90vh",
        backgroundColor: "#0a0a0a",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial"
      }}>
        
        <div style={{ textAlign: "center" }}>

          <h1 style={{
            fontSize: "48px",
            marginBottom: "20px"
          }}>
            MF Beauty Studio
          </h1>

          <p style={{
            fontSize: "20px",
            color: "#aaa"
          }}>
            Freiburg im Breisgau
          </p>

        </div>

      </div>

    </main>

  )

}