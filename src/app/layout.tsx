export const metadata = { title: "TCAS69 Portfolio", description: "Portfolio form using react-hook-form + zustand" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#0b1020", color: "#e8eaf2" }}>
        <div style={{ maxWidth: 960, margin: "40px auto", padding: 24 }}>
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h1 style={{ fontSize: 24, margin: 0 }}>TCAS69 Portfolio</h1>
            <nav style={{ display: "flex", gap: 12 }}>
              <a href="/" style={linkStyle}>เพิ่ม Portfolio</a>
              <a href="/admin" style={linkStyle}>หน้าสำหรับอาจารย์</a>
            </nav>
          </header>
          <div style={{ background: "#131b35", borderRadius: 12, padding: 24, boxShadow: "0 6px 14px rgba(0,0,0,0.25)" }}>
            {children}
          </div>
          <footer style={{ marginTop: 24, opacity: 0.7, fontSize: 12 }}>Built with Next.js + react-hook-form + zustand</footer>
        </div>
      </body>
    </html>
  );
}
const linkStyle: React.CSSProperties = { color: "#a7c0ff", textDecoration: "none", padding: "6px 10px", border: "1px solid #253058", borderRadius: 8 };