// page navigation variables - PERBAIKAN
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    
    // Get the target page from data-nav-link attribute
    const targetPage = this.getAttribute("data-nav-link");
    console.log('Clicked:', targetPage); // Debug line
    
    // Remove active class from all pages and navigation links
    for (let j = 0; j < pages.length; j++) {
      pages[j].classList.remove("active");
      console.log('Removed active from:', pages[j].getAttribute("data-page")); // Debug
    }
    
    for (let j = 0; j < navigationLinks.length; j++) {
      navigationLinks[j].classList.remove("active");
    }
    
    // Add active class to clicked navigation link
    this.classList.add("active");
    
    // Find and activate the target page
    for (let j = 0; j < pages.length; j++) {
      if (pages[j].getAttribute("data-page") === targetPage) {
        pages[j].classList.add("active");
        console.log('Added active to:', pages[j].getAttribute("data-page")); // Debug
        break;
      }
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
  });
}