document.addEventListener('DOMContentLoaded', function() {
    console.log('Emerald Palace System Loaded...');

    const yearSpan = document.querySelector('#current-year');
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    const bookingForm = document.querySelector('.booking-form');
    if(bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            const name = document.getElementById('full-name').value;
            const room = document.getElementById('room-type').value;
            const successMsg = document.createElement('div');
            successMsg.className = 'success-popup';
            successMsg.innerHTML = `✅ Thank you, ${name}!<br>Your booking for ${room} is confirmed.`;
            document.body.appendChild(successMsg);
            setTimeout(() => {
                successMsg.style.transition = "all 0.5s ease";
                successMsg.style.top = "-100px"; 
                successMsg.style.opacity = "0";
                setTimeout(() => successMsg.remove(), 500);
            }, 4000);
        });
    }
    console.log('%c Welcome to Emerald Palace ', 'background: #056d5a; color: #D4A574; font-size: 20px; padding: 5px; border-radius: 5px;');
});