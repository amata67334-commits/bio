
// Initialize Icons
if (window.lucide) {
  lucide.createIcons();
}

// Prevent accidental empty links
document.querySelectorAll('.link-card').forEach(link => {
  link.addEventListener('click', function(event) {
    const url = this.getAttribute('href');

    if (
      !url ||
      url.includes('YOUR_') ||
      url.startsWith('YOUR_')
    ) {
      event.preventDefault();
      alert('This link has not been configured yet.');
    }
  });
});