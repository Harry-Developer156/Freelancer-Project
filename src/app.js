    function menu() {
            document.getElementById("mobileMenu").classList.toggle("hidden");
        }

        let faqBtns = document.querySelectorAll('.faq-question');
        faqBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                let ans = btn.nextElementSibling;
                ans.classList.toggle('hidden');
            });
        });
    
    // testimonial idhar udhar krny k liye
    let slider = document.getElementById("testimonialSlider");
    let slides = slider.children.length;
    let index = 0;

    document.getElementById("nextBtn").onclick = () => {
        index = (index + 1) % slides;
        slider.style.transform = `translateX(-${index * 100}%)`;
    };

    document.getElementById("prevBtn").onclick = () => {
        index = (index - 1 + slides) % slides;
        slider.style.transform = `translateX(-${index * 100}%)`;
    }; 
    // for scrolling smoothly
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });