// Email JS
const contactForm = document.getElementById('contact-form'),
    contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
    e.preventDefault()

    // serviceID / templateID / #Form / publicKey
    emailjs.sendForm('service_2vh0fd9', 'template_2jt2lwa', '#contact-form', '1yUBSl0x1RPHj7zv3')
        .then(() => {
            // Show sent message
            // create element for icon
            var icon = document.createElement('i');
            icon.className = 'ri-mail-send-line';
            icon.style.color = 'green';

            // create element for message
            var message = document.createElement('span');
            message.appendChild(icon); 
            message.appendChild(document.createTextNode(' Votre message a été envoyé avec succès!')); 

            // add message
            contactMessage.appendChild(message); 

            //remove message
            setTimeout(() => {
                contactMessage.textContent = ''
            }, 5000)

            // clear input fields
            contactForm.reset()


        }, () => { 
            // create element for icon
            var icon = document.createElement('i');
            icon.className = 'ri-mail-close-line';
            icon.style.color = 'red';

            // create element for message
            var message = document.createElement('span');
            message.appendChild(icon); 
            message.appendChild(document.createTextNode(' Une erreur est survenue, message non envoyé.'));

            // add message
            contactMessage.appendChild(message); 

            //remove message
            setTimeout(() => {
                contactMessage.textContent = ''
            }, 10000)
        })
}

contactForm.addEventListener('submit', sendEmail)