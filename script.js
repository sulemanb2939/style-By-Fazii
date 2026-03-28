document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const navbar = document.querySelector('.custom-navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.98)';
            navbar.style.boxShadow = 'var(--shadow-gold)';
        } else {
            navbar.style.background = 'rgba(5, 5, 5, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Define dummy time slots for the Salon
    const timeSlots = [
        "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
        "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
        "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
        "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
        "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM",
        "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM", "10:00 PM"
    ];

    const dateInput = document.getElementById('date');
    const timeSlotSelect = document.getElementById('timeSlot');
    const bookingForm = document.getElementById('bookingForm');

    // Set min date to today to prevent past bookings
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    // Dynamic Time Slot generation
    dateInput.addEventListener('change', (e) => {
        const selectedDate = e.target.value;

        if (selectedDate) {
            timeSlotSelect.disabled = false;
            timeSlotSelect.innerHTML = '<option value="" disabled selected>Select Time Slot</option>';

            const now = new Date();
            const isToday = selectedDate === today;

            timeSlots.forEach(slot => {
                let shouldAdd = true;

                // If the selected date is today, remove time slots that have already passed
                if (isToday) {
                    const [time, modifier] = slot.split(' ');
                    let [hours, minutes] = time.split(':');
                    hours = parseInt(hours, 10);
                    if (hours === 12 && modifier === 'AM') hours = 0;
                    if (modifier === 'PM' && hours !== 12) hours += 12;

                    const slotTime = new Date();
                    slotTime.setHours(hours, parseInt(minutes, 10), 0, 0);

                    // Allow 30 min buffer
                    if (slotTime <= now) {
                        shouldAdd = false;
                    }
                }

                if (shouldAdd) {
                    const option = document.createElement('option');
                    option.value = slot;
                    option.textContent = slot;
                    timeSlotSelect.appendChild(option);
                }
            });

            // Handle edge case where all slots for today have passed
            if (timeSlotSelect.options.length === 1) {
                const option = document.createElement('option');
                option.value = "";
                option.disabled = true;
                option.textContent = "No slots available today. Choose another date.";
                timeSlotSelect.appendChild(option);
            }

        } else {
            timeSlotSelect.disabled = true;
            timeSlotSelect.innerHTML = '<option value="" disabled selected>Select Date First</option>';
        }
    });

    // WhatsApp Form Submission Logic
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Capture all form fields
        const branch = document.getElementById('branch').value;
        const service = document.getElementById('service').value;
        const barber = document.getElementById('barber').value;
        const design = document.getElementById('design').value;
        const date = document.getElementById('date').value;
        const timeSlot = document.getElementById('timeSlot').value;
        const clientName = document.getElementById('clientName').value;

        // Dummy Phone number for Style By Fazii (Include country code without + or 00)
        const phoneNumber = "+923030363466";

        // Generate a unique 6-digit Appointment ID
        const appointmentId = "SBF-" + Math.floor(100000 + Math.random() * 900000);

        // Build the WhatsApp message template
        const message = `*New Appointment Request - Style By Fazii* ✂️
-----------------------------------
*Appointment ID:* #${appointmentId}
*Name:* ${clientName}
*Branch:* ${branch}
*Service:* ${service}
*Barber:* ${barber}
*Haircut/Design:* ${design}
*Date:* ${date}
*Time:* ${timeSlot}
-----------------------------------
Please confirm my appointment.`;

        // Encode the message for the URL
        const encodedMessage = encodeURIComponent(message);

        // Open WhatsApp web or app in a new tab
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(whatsappURL, '_blank');
    });

    // Floating WhatsApp Button functionality
    const floatingBtn = document.querySelector('.btn-whatsapp-float');
    if (floatingBtn) {
        floatingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const defaultMsg = encodeURIComponent("Hello Style By Fazii, I would like to inquire about your grooming services.");
            window.open(`https://wa.me/923030363466?text=${defaultMsg}`, '_blank');
        });
    }

    // Scroll Reveal/Fade Animation logic using Intersection Observer
    const fadeElements = document.querySelectorAll('.fade-in-up');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    fadeElements.forEach(el => {
        el.style.opacity = '0'; // Set initial state
        el.style.transform = 'translateY(30px)'; // Set initial state
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
});
