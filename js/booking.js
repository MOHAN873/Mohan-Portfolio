/* Mentorship Booking Modal & Interaction Logic */

document.addEventListener('DOMContentLoaded', () => {
  initBookingModal();
  setDefaultBookingDate();
});

function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const openBtns = document.querySelectorAll('.open-booking-modal');
  const programSelect = document.getElementById('booking-program');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const program = btn.getAttribute('data-program');
      if (program && programSelect) {
        programSelect.value = program;
      }
      modal.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

function setDefaultBookingDate() {
  const dateInput = document.getElementById('booking-date');
  if (!dateInput) return;

  // Set default date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.value = tomorrow.toISOString().split('T')[0];
  dateInput.min = new Date().toISOString().split('T')[0];
}

function handleBookingSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('mentee-name').value;
  const email = document.getElementById('mentee-email').value;
  const program = document.getElementById('booking-program').value;
  const date = document.getElementById('booking-date').value;
  const time = document.getElementById('booking-time').value;

  const modalCard = document.querySelector('.modal-card');
  
  modalCard.innerHTML = `
    <div style="text-align: center; padding: 1.5rem 0;">
      <div style="width: 70px; height: 70px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); border: 2px solid var(--accent-emerald); color: var(--accent-emerald); display: flex; align-items: center; justify-content: center; font-size: 2.2rem; margin: 0 auto 1.5rem;">
        <i class="fa-solid fa-check"></i>
      </div>
      <h3 style="font-size: 1.8rem; margin-bottom: 0.5rem;">Booking Confirmed!</h3>
      <p style="color: var(--text-muted); font-size: 1rem; margin-bottom: 1.5rem;">
        Thank you <strong>${name}</strong>! Your mentorship session for <strong>${program}</strong> has been scheduled.
      </p>

      <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.25rem; text-align: left; margin-bottom: 1.5rem; font-size: 0.9rem;">
        <div style="margin-bottom: 0.4rem;"><strong>Date:</strong> ${date}</div>
        <div style="margin-bottom: 0.4rem;"><strong>Time Slot:</strong> ${time}</div>
        <div style="margin-bottom: 0.4rem;"><strong>Mentor:</strong> Daggumati Mohan Sai</div>
        <div><strong>Calendar Invite:</strong> Sent to ${email}</div>
      </div>

      <button class="btn btn-primary" onclick="location.reload()" style="width: 100%;">
        Done & Close
      </button>
    </div>
  `;
}
