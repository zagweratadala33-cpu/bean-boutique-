document.addEventListener('DOMContentLoaded', function() {

    /* ---- Hamburger Menu ---- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('open');
        });
        document.querySelectorAll('.nav-links a').forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('open');
            });
        });
    }

    /* ---- Active Nav Highlight ---- */
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function(link) {
        var href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });

    /* ---- Slideshow ---- */
    var slideshow = document.querySelector('.hero');
    if (slideshow) {
        var slides = slideshow.querySelectorAll('.hero-slide');
        var dotsContainer = slideshow.querySelector('.slider-nav');
        var prevBtn = slideshow.querySelector('.slider-arrow.prev');
        var nextBtn = slideshow.querySelector('.slider-arrow.next');
        var currentSlide = 0;
        var slideInterval;

        function goToSlide(index) {
            slides.forEach(function(slide, i) {
                slide.classList.remove('active');
            });
            slides[index].classList.add('active');
            if (dotsContainer) {
                var dots = dotsContainer.querySelectorAll('.slider-dot');
                dots.forEach(function(dot, i) {
                    dot.classList.remove('active');
                });
                if (dots[index]) dots[index].classList.add('active');
            }
            currentSlide = index;
        }

        function nextSlide() {
            var next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }

        function prevSlide() {
            var prev = (currentSlide - 1 + slides.length) % slides.length;
            goToSlide(prev);
        }

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        }

        if (slides.length > 0) {
            goToSlide(0);
            slideInterval = setInterval(nextSlide, 5000);
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                prevSlide();
                resetInterval();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                nextSlide();
                resetInterval();
            });
        }

        if (dotsContainer) {
            dotsContainer.addEventListener('click', function(e) {
                if (e.target.classList.contains('slider-dot')) {
                    var dots = dotsContainer.querySelectorAll('.slider-dot');
                    dots.forEach(function(dot, i) {
                        if (dot === e.target) {
                            goToSlide(i);
                            resetInterval();
                        }
                    });
                }
            });
        }
    }

    /* ---- Modal Popup ---- */
    var modal = document.querySelector('.modal-overlay');
    if (modal) {
        var modalClose = modal.querySelector('.modal-close');
        var modalForm = modal.querySelector('.modal-form');

        if (!localStorage.getItem('beanModalShown')) {
            setTimeout(function() {
                modal.classList.add('open');
            }, 2000);
        }

        function closeModal() {
            modal.classList.remove('open');
            localStorage.setItem('beanModalShown', 'true');
        }

        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        if (modalForm) {
            modalForm.addEventListener('submit', function(e) {
                e.preventDefault();
                closeModal();
            });
        }
    }

    /* ---- Coffee Search ---- */
    var searchInput = document.getElementById('coffee-search');
    if (searchInput) {
        var coffeeCards = document.querySelectorAll('.coffee-card');

        searchInput.addEventListener('input', function() {
                var query = this.value.toLowerCase().trim();
            coffeeCards.forEach(function(card) {
                var title = (card.querySelector('h3') || {}).textContent || '';
                var tag = (card.querySelector('.tag') || {}).textContent || '';
                var desc = (card.querySelector('p') || {}).textContent || '';
                var notes = (card.querySelector('.tasting-note') || {}).textContent || '';
                var method = (card.querySelector('.brew-method') || {}).textContent || '';
                var text = (title + ' ' + tag + ' ' + desc + ' ' + notes + ' ' + method).toLowerCase();
                var match = text.indexOf(query) !== -1;
                card.classList.remove('hidden');
                if (query !== '' && !match) {
                    card.classList.add('hidden');
                }
            });
        });
    }

    /* ---- MWK formatter ---- */
    function formatMWK(amount) {
        return 'MWK ' + Math.round(amount).toLocaleString('en-US');
    }

    /* ---- Shopping Cart ---- */
    var cart = {
        items: JSON.parse(localStorage.getItem('beanCart')) || [],

        save: function() {
            localStorage.setItem('beanCart', JSON.stringify(this.items));
        },

        add: function(id, name, price, image) {
            var existing = this.items.find(function(item) {
                return item.id === id;
            });
            if (existing) {
                existing.quantity += 1;
            } else {
                this.items.push({
                    id: id,
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }
            this.save();
            this.updateUI();
            this.showNotification(name + ' added to cart');
        },

        remove: function(id) {
            this.items = this.items.filter(function(item) {
                return item.id !== id;
            });
            this.save();
            this.updateUI();
        },

        getTotal: function() {
            var total = 0;
            this.items.forEach(function(item) {
                total += item.price * item.quantity;
            });
            return total;
        },

        getCount: function() {
            var count = 0;
            this.items.forEach(function(item) {
                count += item.quantity;
            });
            return count;
        },

        updateUI: function() {
            var cartCount = document.getElementById('cart-count');
            if (cartCount) {
        var count = this.getCount();
            cartCount.textContent = count;
            if (count > 0) {
                cartCount.classList.add('visible');
            } else {
                cartCount.classList.remove('visible');
            }
            }

            var cartContainer = document.getElementById('cart-items-container');
            var cartEmpty = document.getElementById('cart-empty');
            var cartSummary = document.getElementById('cart-summary');
            var cartSummaryBlock = document.getElementById('cart-summary-block');

            if (cartContainer) {
                if (this.items.length === 0) {
                    if (cartEmpty) cartEmpty.classList.remove('cart-items-empty');
                    if (cartContainer) cartContainer.classList.add('cart-items-empty');
                    if (cartSummaryBlock) cartSummaryBlock.classList.add('cart-summary-hidden');
                } else {
                    if (cartEmpty) cartEmpty.classList.add('cart-items-empty');
                    if (cartContainer) cartContainer.classList.remove('cart-items-empty');
                    if (cartSummaryBlock) cartSummaryBlock.classList.remove('cart-summary-hidden');

                    cartContainer.innerHTML = '';
                    var self = this;
                    this.items.forEach(function(item) {
                        var div = document.createElement('div');
                        div.className = 'cart-item';
                        div.innerHTML = '<img src="' + item.image + '" alt="' + item.name + '">' +
                            '<div class="cart-item-info">' +
                            '<h4>' + item.name + '</h4>' +
                            '<p>Qty: ' + item.quantity + '</p>' +
                            '</div>' +
                            '<div class="cart-item-price">' + formatMWK(item.price * item.quantity) + '</div>' +
                            '<button class="cart-item-remove" data-id="' + item.id + '">&times;</button>';
                        cartContainer.appendChild(div);
                    });

                    cartContainer.querySelectorAll('.cart-item-remove').forEach(function(btn) {
                        btn.addEventListener('click', function() {
                            self.remove(this.getAttribute('data-id'));
                        });
                    });
                }
            }

            if (cartSummary) {
                var subtotal = this.getTotal();
                var shipping = 6000;
                cartSummary.innerHTML = '<div class="cart-summary-row"><span>Subtotal</span><span>' + formatMWK(subtotal) + '</span></div>' +
                    '<div class="cart-summary-row"><span>Shipping</span><span>' + formatMWK(shipping) + '</span></div>' +
                    '<div class="cart-summary-total"><span>Total</span><span>' + formatMWK(subtotal + shipping) + '</span></div>';
            }
        },

        showNotification: function(message) {
            var existing = document.querySelector('.cart-notification');
            if (existing) existing.remove();

            var notif = document.createElement('div');
            notif.className = 'cart-notification';
            notif.textContent = message;
            document.body.appendChild(notif);

            setTimeout(function() {
                notif.classList.add('show');
            }, 50);

            setTimeout(function() {
                notif.classList.remove('show');
                notif.classList.add('hide');
                setTimeout(function() {
                    notif.remove();
                }, 300);
            }, 2500);
        }
    };

    cart.updateUI();

    document.querySelectorAll('.add-to-cart').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var id = this.getAttribute('data-id');
            var name = this.getAttribute('data-name');
            var price = parseFloat(this.getAttribute('data-price'));
            var image = this.getAttribute('data-image');
            cart.add(id, name, price, image);
        });
    });

    /* ---- Subscribe button placeholders ---- */
    document.querySelectorAll('.js-subscribe').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            cart.showNotification('Subscription sign-up will be available once online transactions are enabled');
        });
    });

    /* ---- Checkout placeholder ---- */
    var checkoutBtn = document.querySelector('.js-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            cart.showNotification('Online checkout will be available once online transactions are enabled. Your selections are saved for your next visit');
        });
    }

    /* ---- Form validation ---- */
    var regForm = document.getElementById('registration-form');
    if (regForm) {
        var formError = document.createElement('div');
        formError.className = 'form-error';
        regForm.appendChild(formError);

        regForm.addEventListener('submit', function(e) {
            var firstName = document.getElementById('first-name');
            var lastName = document.getElementById('last-name');
            var email = document.getElementById('email');
            var valid = true;

            [firstName, lastName, email].forEach(function(field) {
                field.style.borderColor = '';
            });
            formError.textContent = '';
            formError.style.display = 'none';

            if (!firstName.value.trim()) {
                firstName.style.borderColor = '#C8683A';
                valid = false;
            }
            if (!lastName.value.trim()) {
                lastName.style.borderColor = '#C8683A';
                valid = false;
            }
            if (!email.value.trim() || email.value.indexOf('@') === -1) {
                email.style.borderColor = '#C8683A';
                valid = false;
            }

            if (!valid) {
                e.preventDefault();
                formError.textContent = 'Please fill in all required fields';
                formError.style.display = 'block';
            }
        });
    }
});
