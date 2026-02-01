const AppComponents = {
    header: `
        <header class="site-header">
            <div class="container header-container">
                <a href="index.html" class="logo">
                    <img src="assets/images/logo.png" alt="Apex Legal Group" style="height: 50px;">
                    <!-- <span class="logo-text">Apex Legal Group</span> -->
                </a>
                <button class="mobile-menu-toggle" aria-label="Toggle Menu">
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                </button>
                <nav class="main-nav">
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="about.html">About</a></li>
                        <li><a href="practice-areas.html">Practice Areas</a></li>
                        <li><a href="resources.html">Resources</a></li>
                        <li><a href="contact.html" class="btn btn-primary">Contact Us</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    `,
    footer: `
        <footer class="site-footer section">
            <div class="container footer-grid">
                <div class="footer-col">
                    <h3>Apex Legal Group</h3>
                    <p>Providing expert legal counsel with integrity and dedication. Your trusted partner in navigating complex legal landscapes.</p>
                </div>
                <div class="footer-col">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="practice-areas.html">Practice Areas</a></li>
                        <li><a href="resources.html">Blog</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Contact</h4>
                    <p>123 Legal Avenue, Suite 100<br>Cityville, ST 12345</p>
                    <p>Phone: (555) 123-4567<br>Email: info@apexlegal.com</p>
                </div>
            </div>
            <div class="footer-bottom container">
                <p>&copy; ${new Date().getFullYear()} Apex Legal Group. All rights reserved.</p>
                <p class="disclaimer">Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
            </div>
        </footer>
    `
};

function loadComponents() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (headerPlaceholder) headerPlaceholder.innerHTML = AppComponents.header;
    if (footerPlaceholder) footerPlaceholder.innerHTML = AppComponents.footer;

    // Initialize Menu Toggle after injection
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.main-nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
}

document.addEventListener('DOMContentLoaded', loadComponents);
