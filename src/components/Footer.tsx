import './Footer.css'

const Footer = () => {
  return (
    <footer>
      <div className="footer-bar d-f jc-sb">
        <div>
          <div><img src="/images/footer-logo.svg" alt="footer" /></div>
          <p className="footer-desc">
            Through personalized attention and innovative teaching methods,
            our school empower our children to thrive both academically & socially.
          </p>
          <div className="footer-social d-f">
            <a href="" className="d-b">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="24" fill="#AED032" />
                <path d="M24.4721 29L21.6338 19H23.9248L25.5667 25.9482H25.649L27.4605 19H29.4221L31.2287 25.9629H31.3159L32.9579 19H35.2488L32.4105 29H30.3666L28.4776 22.4619H28.4001L26.516 29H24.4721Z" fill="white" />
                <path d="M12.751 20.7432V19H20.8977V20.7432H17.8609V29H15.7878V20.7432H12.751Z" fill="white" />
              </svg>
            </a>
            <a href="" className="d-b">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="24" fill="#AED032" />
                <path d="M27.9793 22.2795C27.9133 22.0482 27.8206 21.8438 27.7012 21.6663C27.5817 21.4857 27.4356 21.3337 27.2627 21.2101C27.093 21.0833 26.8981 20.9867 26.6781 20.9202C26.4612 20.8536 26.2208 20.8203 25.9568 20.8203C25.4633 20.8203 25.0296 20.9439 24.6556 21.1911C24.2847 21.4382 23.9955 21.7978 23.7881 22.27C23.5806 22.7389 23.4769 23.3124 23.4769 23.9905C23.4769 24.6686 23.5791 25.2452 23.7834 25.7205C23.9877 26.1958 24.2768 26.5586 24.6509 26.8089C25.0249 27.0561 25.4665 27.1797 25.9756 27.1797C26.4377 27.1797 26.8321 27.0973 27.159 26.9325C27.489 26.7646 27.7405 26.5285 27.9133 26.2243C28.0893 25.9202 28.1774 25.5605 28.1774 25.1454L28.5922 25.2072H26.1029V23.6578H30.1433V24.884C30.1433 25.7395 29.9642 26.4747 29.6059 27.0894C29.2476 27.7009 28.7541 28.173 28.1255 28.5057C27.4969 28.8352 26.7771 29 25.9662 29C25.061 29 24.2658 28.7988 23.5806 28.3964C22.8955 27.9908 22.3611 27.4157 21.9777 26.6711C21.5974 25.9233 21.4072 25.0361 21.4072 24.0095C21.4072 23.2205 21.5204 22.5171 21.7467 21.8992C21.9761 21.2782 22.2967 20.7522 22.7084 20.3213C23.1202 19.8904 23.5995 19.5624 24.1464 19.3375C24.6933 19.1125 25.2857 19 25.9238 19C26.4707 19 26.9799 19.0808 27.4513 19.2424C27.9228 19.4008 28.3408 19.6258 28.7054 19.9173C29.0731 20.2088 29.3733 20.5558 29.6059 20.9582C29.8385 21.3574 29.9877 21.7978 30.0538 22.2795H27.9793Z" fill="white" />
                <path d="M19.8979 19.1333V28.8671H17.8564V19.1333H19.8979Z" fill="white" />
              </svg>
            </a>
            <a href="" className="d-b">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="24" fill="#AED032" />
                <path d="M24.1631 29V19H28.1347C28.8645 19 29.4732 19.109 29.9607 19.3271C30.4483 19.5452 30.8148 19.848 31.0602 20.2354C31.3056 20.6195 31.4283 21.0622 31.4283 21.5635C31.4283 21.9541 31.3508 22.2975 31.1958 22.5937C31.0408 22.8867 30.8277 23.1276 30.5565 23.3164C30.2885 23.502 29.9817 23.6338 29.6362 23.7119V23.8096C30.014 23.8258 30.3676 23.9333 30.6969 24.1318C31.0295 24.3304 31.2992 24.6087 31.5058 24.9668C31.7125 25.3216 31.8158 25.7448 31.8158 26.2363C31.8158 26.7669 31.685 27.2406 31.4235 27.6572C31.1652 28.0706 30.7825 28.3978 30.2756 28.6387C29.7686 28.8796 29.1438 29 28.4011 29H24.1631ZM26.2603 27.2715H27.9701C28.5545 27.2715 28.9807 27.1592 29.2487 26.9346C29.5168 26.7067 29.6508 26.404 29.6508 26.0264C29.6508 25.7497 29.5846 25.5055 29.4522 25.2939C29.3198 25.0824 29.1309 24.9163 28.8855 24.7959C28.6433 24.6755 28.3543 24.6152 28.0185 24.6152H26.2603V27.2715ZM26.2603 23.1846H27.8151C28.1025 23.1846 28.3575 23.1341 28.5803 23.0332C28.8064 22.929 28.984 22.7826 29.1131 22.5937C29.2455 22.4049 29.3117 22.1787 29.3117 21.915C29.3117 21.5537 29.1842 21.2624 28.9291 21.041C28.6772 20.8197 28.3188 20.709 27.8538 20.709H26.2603V23.1846Z" fill="white" />
                <path d="M16.1846 29V19H22.7523V20.7432H18.2818V23.126H22.3164V24.8691H18.2818V29H16.1846Z" fill="white" />
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-menu d-f">
          <div>
            <h5 className="footer-bl-title">Links</h5>
            <ul className="footer-bl-list">
              <li><a href="">Homepage v1</a></li>
              <li><a href="">Homepage v2</a></li>
              <li><a href="">Homepage v3</a></li>
              <li><a href="">About</a></li>
              <li><a href="">Teachers</a></li>
              <li><a href="">Upcoming Events</a></li>
            </ul>
          </div>
          <div>
            <h5 className="footer-bl-title">Classes</h5>
            <ul className="footer-bl-list">
              <li><a href="">Toddler Class</a></li>
              <li><a href="">Early Learning</a></li>
              <li><a href="">Art & Craft</a></li>
              <li><a href="">Science & Nature</a></li>
              <li><a href="">Music</a></li>
              <li><a href="">Leadership</a></li>
            </ul>
          </div>
          <div>
            <h5 className="footer-bl-title">Contact</h5>
            <ul className="footer-bl-list footer-bl-contact">
              <li>123 Kindergarten Lane, Eduville</li>
              <li>555-1234-567</li>
              <li>info@kidztar.edu</li>
            </ul>
            <a href="" className="footer-bl-link">Send A Message</a>
          </div>
        </div>
      </div>
     <div className="footer-info d-f jc-sb align-center">
       <div className="footer-links d-f">
        <a href="" className="d-b">Privacy Policy</a>
        <p>/</p>
        <a href="" className="d-b">Terms and Condition</a>
        <p>/</p>
        <a href="" className="d-b">Site Map</a>
       </div>
       <p>Copyright &copy; 2024 Kidztar. All rights reserved.</p>
     </div>
    </footer>
  )
}

export default Footer