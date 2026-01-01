import React from 'react'

function Footer() {
  return (
    <footer>
    <div className="footer-content">
        <div className="footer-section">
            <h3>Cyber Nova</h3>
            <p>Where culinary art meets digital innovation. Experience flavors from another dimension in our cyber-enhanced dining environment.</p>
            <div className="social-links">
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-facebook"></i></a>
                <a href="#"><i className="fab fa-tiktok"></i></a>
            </div>
        </div>
        <div className="footer-section">
            <h3>Contact Info</h3>
            <p><i className="fas fa-map-marker-alt"></i> Neon District, Cyber City 7X7A-9T3</p>
            <p><i className="fas fa-phone"></i> +1 (555) 902-10B0</p>
            <p><i className="fas fa-envelope"></i> info@cybernovadining.com</p>
        </div>
        <div className="footer-section">
            <h3>Operating Hours</h3>
            <p>Monday - Thursday: 18:00 - 23:30</p>
            <p>Friday - Saturday: 18:00 - 02:00</p>
            <p>Sunday: 17:00 - 22:00</p>
        </div>
        <div className="footer-section">
            <h3>Newsletter</h3>
            <p>Subscribe to our neural network for updates on new menu items and special events.</p>
            <input type="text" placeholder="Your email address" style={{ width: '100%', padding: '10px', marginTop: '10px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: '5px', color: 'var(--text)' }}/>
            <button className="add-to-cart" style={{ marginTop: '15px' }}>Subscribe</button>
        </div>
    </div>
    <div className="copyright">
        <p>&copy; 2023 Cyber Nova Dining Experience. All code rights reserved. | Designed in the Metaverse</p>
    </div>
</footer>
  )
}

export default Footer