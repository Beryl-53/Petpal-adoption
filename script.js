// Function: Confetti burst effect for extra vibe
function confettiBurst() {
  for (let i = 0; i < 18; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.position = 'fixed';
    confetti.style.left = (50 + Math.random() * 40 - 20) + 'vw';
    confetti.style.top = (40 + Math.random() * 20 - 10) + 'vh';
    confetti.style.width = '12px';
    confetti.style.height = '12px';
    confetti.style.background = `linear-gradient(135deg, #ff5a5f, #ffb400, #008489)`;
    confetti.style.borderRadius = '50%';
    confetti.style.opacity = '0.8';
    confetti.style.zIndex = '999';
    confetti.style.pointerEvents = 'none';
    confetti.style.animation = 'confettiAnim 1.2s linear forwards';
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 1200);
  }
}

// Add confetti animation to CSS dynamically
const confettiStyle = document.createElement('style');
confettiStyle.innerHTML = `@keyframes confettiAnim { 0%{opacity:0.8;transform:scale(0.7) translateY(0);} 50%{opacity:1;transform:scale(1.2) translateY(-40px);} 100%{opacity:0;transform:scale(0.2) translateY(60px);} } .confetti{box-shadow:0 2px 8px #ff5a5f44;}`;
document.head.appendChild(confettiStyle);
// Part 2 & 3: JavaScript Functions — Scope, Parameters, Return Values & Animation Triggers
// -----------------------------------------------------------------------------
// This file contains reusable functions, scope demonstrations, and dynamic animation triggers for the Airbnb-themed page.


// Global variable for modal state
let modalActive = false;
let bookingTimeout = null;

// Function: Calculate adoption fee after discount (in shillings)
function calculateAdoptionFee(price, discountPercent) {
  const discount = price * (discountPercent / 100);
  return Math.round(price - discount); // Returns fee in shillings
}

// Function: Toggle modal visibility (demonstrates DOM manipulation & scope)
function toggleModal(showSuccess = false) {
  modalActive = !modalActive;
  const modal = document.querySelector('.modal');
  const spinner = document.querySelector('.spinner');
  const successMsg = document.querySelector('.success-message');
  if (modalActive) {
    modal.classList.add('active');
    spinner.style.display = showSuccess ? 'none' : 'block';
    successMsg.style.display = showSuccess ? 'block' : 'none';
  } else {
    modal.classList.remove('active');
    spinner.style.display = 'none';
    successMsg.style.display = 'none';
  }
}

// Function: Flip card (demonstrates reusability & DOM manipulation)
function flipCard(cardElement) {
  cardElement.classList.toggle('flipped');
}

// Function: Start/stop loading spinner (demonstrates parameters & scope)
function setLoading(isLoading) {
  const spinner = document.querySelector('.spinner');
  const successMsg = document.querySelector('.success-message');
  if (spinner) {
    spinner.style.display = isLoading ? 'block' : 'none';
    if (!isLoading && successMsg) {
      successMsg.style.display = 'block';
      setTimeout(() => successMsg.style.display = 'none', 2000);
    }
  }
}

// Function: Animate floating icons (extra life)
function animateFloatingIcons() {
  document.querySelectorAll('.float-icon').forEach((icon, i) => {
    icon.style.animationDelay = (i * 0.7) + 's';
  });
}

// Function: Add sparkle effect to cards
function sparkleCard(cardId) {
  const card = document.getElementById(cardId);
  if (!card) return;
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  sparkle.style.position = 'absolute';
  sparkle.style.top = Math.random() * 80 + 'px';
  sparkle.style.left = Math.random() * 220 + 'px';
  sparkle.style.width = '18px';
  sparkle.style.height = '18px';
  sparkle.style.background = 'radial-gradient(circle, #ffb400 60%, #fff0 100%)';
  sparkle.style.borderRadius = '50%';
  sparkle.style.opacity = '0.8';
  sparkle.style.pointerEvents = 'none';
  sparkle.style.zIndex = '10';
  sparkle.style.animation = 'sparkleAnim 1.2s linear forwards';
  card.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1200);
}

// Add sparkle animation to CSS dynamically
const style = document.createElement('style');
style.innerHTML = `@keyframes sparkleAnim { 0%{opacity:0.8;transform:scale(0.7);} 50%{opacity:1;transform:scale(1.2);} 100%{opacity:0;transform:scale(0.2);} }`;
document.head.appendChild(style);

// Event listeners for interactive elements
window.addEventListener('DOMContentLoaded', function() {
  animateFloatingIcons();

  // Button triggers modal for each card
  document.getElementById('bookBtn').addEventListener('click', function() {
    toggleModal();
    setLoading(true);
    sparkleCard('card1');
    confettiBurst();
    if (bookingTimeout) clearTimeout(bookingTimeout);
    bookingTimeout = setTimeout(() => {
      setLoading(false);
      document.querySelector('.success-message').style.display = 'block';
      confettiBurst();
    }, 1500);
  });
  document.getElementById('bookBtn2').addEventListener('click', function() {
    toggleModal();
    setLoading(true);
    sparkleCard('card2');
    confettiBurst();
    if (bookingTimeout) clearTimeout(bookingTimeout);
    bookingTimeout = setTimeout(() => {
      setLoading(false);
      document.querySelector('.success-message').style.display = 'block';
      confettiBurst();
    }, 1500);
  });
  // Removed bunny adoption logic

  // Card flip on click for all cards
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function(e) {
      // Prevent flip if button is clicked
      if (e.target.classList.contains('btn')) return;
      flipCard(this);
      sparkleCard(this.id);
    });
  });

  // Modal close button
  document.getElementById('closeModal').addEventListener('click', function() {
    toggleModal();
    if (bookingTimeout) clearTimeout(bookingTimeout);
  });

  // Show discounted adoption fee in cards
  const priceEl = document.getElementById('price');
  if (priceEl) {
    const originalPrice = 120;
    const discount = 15;
    priceEl.textContent = 'Adoption Fee: ' + calculateAdoptionFee(originalPrice, discount) + ' Shillings';
  }
  const priceEl2 = document.getElementById('price2');
  if (priceEl2) {
    const originalPrice2 = 180;
    const discount2 = 10;
    priceEl2.textContent = 'Adoption Fee: ' + calculateAdoptionFee(originalPrice2, discount2) + ' Shillings';
  }
  // Removed bunny price logic
});
