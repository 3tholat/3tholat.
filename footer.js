class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background-color: #8B5A2B;
          color: white;
          padding: 2rem;
          text-align: center;
          margin-top: auto;
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .social-links {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .social-links a {
          color: white;
          transition: opacity 0.2s;
        }
        .social-links a:hover {
          opacity: 0.8;
        }
        .copyright {
          margin-top: 1rem;
          font-size: 0.9rem;
        }
      </style>
      <footer>
        <div class="footer-content">
          <div class="social-links">
            <a href="https://www.instagram.com/3tholat.air" aria-label="Instagram">
              <i data-feather="instagram"></i>
            </a>
            <a href="https://wa.me/07875858618" aria-label="WhatsApp">
              <i data-feather="message-circle"></i>
            </a>
          </div>
          <p class="copyright">جميع الحقوق محفوظة © 2024 3tholt</p>
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);