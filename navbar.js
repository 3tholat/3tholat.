class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background-color: #8B5A2B;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .logo { 
          color: white; 
          font-weight: bold; 
          font-size: 1.5rem;
          font-family: 'Tajawal', sans-serif;
        }
        ul { 
          display: flex; 
          gap: 1.5rem; 
          list-style: none; 
          margin: 0; 
          padding: 0; 
        }
        a { 
          color: white; 
          text-decoration: none; 
          transition: opacity 0.2s;
          font-weight: 500;
        }
        a:hover { 
          opacity: 0.8; 
        }
        .active {
          border-bottom: 2px solid white;
        }
        @media (max-width: 768px) {
          nav {
            flex-direction: column;
            padding: 1rem;
          }
          ul {
            margin-top: 1rem;
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      </style>
      <nav>
        <div class="logo">3tholt</div>
        <ul>
          <li><a href="index.html">الرئيسية</a></li>
          <li><a href="dashboard.html" class="active">لوحة التحكم</a></li>
          <li><a href="#packages">الباقات</a></li>
          <li><a href="#complaints">الشكاوى</a></li>
        </ul>
      </nav>
    `;
  }
}
customElements.define('custom-navbar', CustomNavbar);