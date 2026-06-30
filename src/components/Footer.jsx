import { quickLinks, socials } from '../data'
import './Footer.css'
export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="footer-top container-fluid px-0">
        <div className="footer-brand">
          <div className="brand-mark footer-mark">P</div>
          <div>
            <div className="brand-name" >Pet Store</div>
            <p>Providing quality products and care essentials for happy and healthy pets.</p>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <div>
            {quickLinks.map((link) => (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-list">
            {socials.map((item) => (
              <a key={item.name} href={item.href} aria-label={item.name}>
                <i className={`bi ${item.icon}`} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">© 2026 Pet Store. All Rights Reserved.</div>
    </footer>
  )
}
