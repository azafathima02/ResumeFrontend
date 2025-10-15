import React from 'react';

function Footer() {
  return (
    <footer style={{
      backgroundColor: "#1c1c1c",
      color: "#f1f1f1",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {/* About Section */}
        <div style={{ flex: "1", minWidth: "200px", marginBottom: "20px" }}>
          <h4 style={{ marginBottom: "10px" }}>About Us</h4>
          <p>Resume Builder website helping you craft professional resumes that get noticed.</p>
        </div>

        {/* Quick Links */}
        <div style={{ flex: "1", minWidth: "200px", marginBottom: "20px" }}>
          <h4 style={{ marginBottom: "10px" }}>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: "0", lineHeight: "1.8" }}>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={{ flex: "1", minWidth: "200px", marginBottom: "20px" }}>
          <h4 style={{ marginBottom: "10px" }}>Contact</h4>
          <p>Email: <a href="mailto:athul@gmail.com" style={{ color: "#f1f1f1" }}>athul@gmail.com</a></p>
          <p>Phone: <a href="tel:345678" style={{ color: "#f1f1f1" }}>345678</a></p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div style={{
        textAlign: "center",
        marginTop: "30px",
        fontSize: "14px",
        borderTop: "1px solid #444",
        paddingTop: "20px",
        lineHeight: "1.8"
      }}>
        <div style={{display:"flex", justifyContent:"center"}}>
          <p>Your career journey starts here 🚀</p>
          <p>Craft a resume that gets noticed and opens doors.</p>
          <p>© 2025 ResumeBuilder. All rights reserved.</p>
          <p>Privacy Policy | Terms & Conditions | Support</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
