const revealItems = document.querySelectorAll('.fade-up');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => io.observe(item));
document.getElementById('year').textContent = new Date().getFullYear();

/*
  ===========================================================
  HOW TO REPLACE IMAGE PLACEHOLDERS LATER
  ===========================================================
  1) ابحث داخل index.html عن data-replace مثل:
     data-replace="hero-image"

  2) بدّل البلوك الحالي بهذا المثال:

     <img src="assets/your-image.jpg" alt="وصف الصورة" class="real-image" />

  3) وإذا رغبت بخلفية CSS بدل img، أضف في styles.css:

     .your-block {
       background: url('assets/your-image.jpg') center/cover no-repeat;
     }

  4) المشروع Static وجاهز للنشر مباشرة على GitHub Pages.
*/
