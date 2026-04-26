// Auto-dismiss flash alerts
document.addEventListener('DOMContentLoaded', function () {
  const alerts = document.querySelectorAll('.alert');
  alerts.forEach(alert => {
    setTimeout(() => {
      const bsAlert = new bootstrap.Alert(alert);
      bsAlert.close();
    }, 4000);
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="/#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const hash = this.getAttribute('href').replace('/', '');
      if (window.location.pathname === '/') {
        e.preventDefault();
        const target = document.querySelector(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
