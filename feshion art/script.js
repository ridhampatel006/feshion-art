// === Product Filter Functionality ===
const filterBtns = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active from all
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");
    products.forEach((product) => {
      if (category === "all" || product.getAttribute("data-category") === category) {
        product.style.display = "block";
        product.style.animation = "fadeIn 0.5s ease";
      } else {
        product.style.display = "none";
      }
    });
  });
});

// === Smooth Fade Animation on Scroll ===
const fadeElems = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

fadeElems.forEach(elem => observer.observe(elem));

// === Contact Form Success Handling ===
function showSuccess(event) {
    // Submit the form data
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    // Show success message
    form.style.display = 'none';
    successMessage.style.display = 'block';
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth' });
    
    return true; // Allow the form to submit
}

// === Coming Soon Notification Handling ===
function notifyMe(category) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 15px;
        box-shadow: 0 5px 25px rgba(0,0,0,0.2);
        z-index: 1000;
        max-width: 90%;
        width: 400px;
    `;
    
    modal.innerHTML = `
        <h3 style="color: #ff2d75; margin-bottom: 20px;">Get Notified</h3>
        <p style="margin-bottom: 15px;">Enter your email to be notified when our ${category} collection launches!</p>
        <input type="email" id="notifyEmail" placeholder="Your Email" style="width: 100%; padding: 10px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 5px;">
        <button onclick="submitNotification('${category}')" style="background: #ff2d75; color: white; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer;">Submit</button>
        <button onclick="this.parentElement.remove()" style="background: #gray; color: #666; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer; margin-left: 10px;">Cancel</button>
    `;
    
    document.body.appendChild(modal);
}

function submitNotification(category) {
    const email = document.getElementById('notifyEmail').value;
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Here you can add code to submit the email to your notification system
    alert('Thank you! We\'ll notify you when our ' + category + ' collection launches.');
    document.querySelector('div[style*="position: fixed"]').remove();
}

// === Contact Form Handling ===
function handleSubmit(event) {
    event.preventDefault();
    
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const formData = new FormData(form);
    
    // Basic validation
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const phone = formData.get('phone').trim();
    const message = formData.get('message').trim();
    
    if (!name || !email || !phone || !message) {
        showStatus('Please fill in all fields', 'error');
        return false;
    }
    
    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showStatus('Please enter a valid email address', 'error');
        return false;
    }
    
    // Phone validation
    if (!/^\d{10}$/.test(phone)) {
        showStatus('Please enter a valid 10-digit phone number', 'error');
        return false;
    }

    // Simulate form submission
    // In a real application, you would send this data to a server
    setTimeout(() => {
        showStatus('Thank you for your message! We will get back to you soon.', 'success');
        form.reset();
    }, 1000);

    return false;
}

function showStatus(message, type) {
    const formStatus = document.getElementById('formStatus');
    formStatus.textContent = message;
    formStatus.className = type;
    
    if (type === 'success') {
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }
}