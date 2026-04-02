// ================== Header ================== //
function navbarBtn() {
    let nav = document.querySelector(".ul-nav")
    let btnNav = document.querySelector(".nav-btn")
    btnNav.addEventListener("click", function () {
        nav.classList.toggle("hidden")
    })
    btnNav.addEventListener("click", function (e) {
        e.stopPropagation();   
    });
    document.addEventListener("click", function () {
        nav.classList.remove("hidden")
    });
}
navbarBtn() 
// ================== Header ================== //
// ================== About  ==================//
const counters = document.querySelectorAll(".text span");
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute("data-target");
            let count = 0;
            const updateCounter = () => {
                const increment = target / 100;
                if (count < target) {
                    count += increment;
                    counter.innerText = Math.ceil(count);
                    setTimeout(updateCounter, 70);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };
            updateCounter();
            observer.unobserve(counter); 
        }
    });
}, {
    threshold: .5
});
counters.forEach(counter => {
    observer.observe(counter);
});
// ================== About  ==================//
// ========== section book ====================//
// let indexBook = document.querySelectorAll(".index ul li a")
// indexBook.addEventListener("click", function () {
//     indexBook.classList.add("after")
// });
let indexBook = document.querySelectorAll(".index ul li a");
indexBook.forEach(link => {
    link.addEventListener("click", function () {
        indexBook.forEach(l => l.classList.remove("after"));
        this.classList.add("after");
    });
});
// ========== section book ====================//
// Filter functionality
        const filterButtons = document.querySelectorAll('.filter-btn');
        const bookCards = document.querySelectorAll('.book-card');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const category = button.dataset.category;
                bookCards.forEach(card => {
                    if (category === 'all' || card.dataset.category === category) {
                        card.style.display = 'flex';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            if (card.style.opacity === '0') {
                                card.style.display = 'none';
                            }
                        }, 300);
                    }
                });
            });
        });
        // Smooth scroll prevention for buttons
        document.querySelectorAll('a[href="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                // Add your modal or other functionality here
                console.log('Book action clicked!');
            });
        });

// ================== Contact Form ==================//

// function submitButtonClicked() {
//     const form = document.getElementById('submitBtn');
//     const successDiv = document.querySelector('.success');
//     form.addEventListener("click", () => {
//         successDiv.style.display = 'block';
//     });
//     form.style.display = 'none';
//     successDiv.style.display = 'block';
// }   