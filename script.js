document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', async function (event) {
        event.preventDefault(); // Stop the page from refreshing

        // 1. UI Feedback: Show "Sending..."
        formStatus.textContent = 'Sending your message...';
        formStatus.style.color = '#ffffff';

        const formData = new FormData(this);

        try {
            // 2. Send the actual data to the form service
            const response = await fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            // 3. Handle the server response
            if (response.ok) {
                formStatus.textContent = 'Message sent successfully! I will get back to you soon.';
                formStatus.style.color = '#28a745'; // Green for success
                contactForm.reset(); // Clear the form fields
            } else {
                const data = await response.json();
                formStatus.textContent = data.errors ? data.errors.map(e => e.message).join(", ") : 'Oops! There was a problem.';
                formStatus.style.color = '#dc3545'; // Red for error
            }
        } catch (error) {
            // 4. Handle connection issues
            formStatus.textContent = 'Connection error. Please check your internet and try again.';
            formStatus.style.color = '#dc3545';
        }
    });
});