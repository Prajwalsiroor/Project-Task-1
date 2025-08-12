const progressBars = document.querySelectorAll('.progress div');

window.addEventListener('scroll', () => {
  progressBars.forEach(bar => {
    const skillLevel = bar.getAttribute('data-skill');
    const barTop = bar.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (barTop < windowHeight - 50) {
      bar.style.width = skillLevel + '%';
    }
  });
});


document.getElementById('contact-form').addEventListener('submit', e => {e.preventDefault();
  alert("Thank you! Your message has been sent.");
});