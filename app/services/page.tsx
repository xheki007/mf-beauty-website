export default function ServicesPage() {

  return (

    <main style={{

      minHeight: "100vh",

      backgroundColor: "#0a0a0a",

      color: "white",

      padding: "60px",

      fontFamily: "Arial"

    }}>


      <h1 style={{

        fontSize: "42px",

        marginBottom: "40px"

      }}>

        Our Services

      </h1>


      <div style={{

        display: "grid",

        gap: "20px"

      }}>


        {services.map(service => (

          <div key={service.name} style={{

            padding: "25px",

            border: "1px solid #222",

            borderRadius: "10px",

            backgroundColor: "#111"

          }}>


            <h2>{service.name}</h2>

            <p style={{ color: "#aaa" }}>
              {service.duration}
            </p>

            <p style={{

              color: "#FFD700",

              fontWeight: "bold"

            }}>
              {service.price}
            </p>

          </div>

        ))}


      </div>

    </main>

  )

}



const services = [

  {

    name: "Microblading",

    duration: "1h 30m",

    price: "349€"

  },

  {

    name: "Powder Brows",

    duration: "1h 30m",

    price: "349€"

  },

  {

    name: "Lip Pigmentation",

    duration: "2h 30m",

    price: "299€"

  },

  {

    name: "Eyeliner",

    duration: "2h",

    price: "299€"

  }

]