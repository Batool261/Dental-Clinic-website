// عناصر التحكم
const openFormBtn = document.getElementById('openFormBtn');
const appointmentModal = document.getElementById('appointmentModal');
const closeModal = document.getElementById('closeModal');
const form = document.getElementById('appointmentForm');
const successMessage = document.getElementById('successMessage');

// فتح النافذة عند الضغط على زر الحجز
openFormBtn.addEventListener('click', () => {
  appointmentModal.style.display = 'flex';
  successMessage.style.display = 'none';
});

// إغلاق النافذة عند الضغط على X
closeModal.addEventListener('click', () => {
  appointmentModal.style.display = 'none';
});

// إغلاق النافذة عند الضغط خارج المحتوى
window.addEventListener('click', (event) => {
  if (event.target === appointmentModal) {
    appointmentModal.style.display = 'none';
  }
});

// عند تأكيد الموعد
form.addEventListener('submit', function(event) {
  event.preventDefault();
  successMessage.style.display = 'block';

  // إخفاء الرسالة والنافذة بعد 5 ثواني
  setTimeout(() => {
    successMessage.style.display = 'none';
    appointmentModal.style.display = 'none';
    form.reset();
  }, 5000);
});

