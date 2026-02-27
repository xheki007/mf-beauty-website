"use client";

import { useState } from "react";

export default function BookingPage() {

  const [name, setName] = useState("");

  const [phone, setPhone] = useState("");

  const [service, setService] = useState("Microblading");


  function sendWhatsApp() {

    const number = "49172XXXXXXX";

    const message =
      `Hello, my name is ${name}. I want to book: ${service}. My phone: ${phone}`;

    const url =
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

  }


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

        Book Appointment

      </h1>


      <div style={{

        maxWidth: "400px",

        display: "grid",

        gap: "20px"

      }}>


        <input

          placeholder="Your Name"

          value={name}

          onChange={(e) => setName(e.target.value)}

          style={inputStyle}

        />


        <input

          placeholder="Phone"

          value={phone}

          onChange={(e) => setPhone(e.target.value)}

          style={inputStyle}

        />


        <select

          value={service}

          onChange={(e) => setService(e.target.value)}

          style={inputStyle}

        >

          <option>Microblading</option>

          <option>Powder Brows</option>

          <option>Lips</option>

          <option>Eyeliner</option>

        </select>


        <button

          onClick={sendWhatsApp}

          style={buttonStyle}

        >

          Book via WhatsApp

        </button>


      </div>


    </main>

  )

}


const inputStyle = {

  padding: "15px",

  backgroundColor: "#111",

  border: "1px solid #333",

  color: "white"

}


const buttonStyle = {

  padding: "15px",

  backgroundColor: "#FFD700",

  border: "none",

  fontWeight: "bold",

  cursor: "pointer"

}