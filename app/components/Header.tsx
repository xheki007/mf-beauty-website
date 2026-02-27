import Image from "next/image";

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)"
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "18px"
        }}
      >
        {/* LEFT: LOGO */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background:
                "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,215,0,0.03))",
              border: "1px solid rgba(255,215,0,0.18)",
              display: "grid",
              placeItems: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)"
            }}
          >
            <Image
              src="/images/logo-mf.png"
              width={44}
              height={44}
              alt="MF Logo"
              style={{ objectFit: "contain" }}
            />
          </div>

          <div style={{ lineHeight: 1.1 }}>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "1.4px",
                color: "white"
              }}
            >
              MF Beauty
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.62)" }}>
              Freiburg im Breisgau
            </div>
          </div>
        </div>

        {/* RIGHT: NAV */}
        <nav style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <a href="/services" style={navLink}>
            Services
          </a>
          <a href="/booking" style={navLink}>
            Booking
          </a>
          <a href="#" style={navLink}>
            Contact
          </a>

          {/* CTA */}
          <a
            href="#"
            style={{
              marginLeft: 10,
              padding: "10px 14px",
              borderRadius: 14,
              background:
                "linear-gradient(135deg, rgba(255,215,0,0.95), rgba(255,170,0,0.9))",
              color: "black",
              fontWeight: 800,
              fontSize: 14,
              textDecoration: "none",
              boxShadow: "0 12px 30px rgba(255,200,0,0.12)"
            }}
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

const navLink: React.CSSProperties = {
  color: "rgba(255,255,255,0.9)",
  textDecoration: "none",
  fontSize: 15,
  fontWeight: 600,
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.08)",
  background: "rgba(255,255,255,0.03)"
};