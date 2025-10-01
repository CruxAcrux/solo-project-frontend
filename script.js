document.getElementById('visitor-form').addEventListener('submit', async (event) => {
    event.preventDefault(); // Takes the HTML form with the name called "visit-form". Adding eventlistener to react when hitting submit.

    const firstNameInput = document.getElementById('firstname');
    const surnameInput = document.getElementById('surname');
    const messageElement = document.getElementById('message');
    
    // Captures input data and makes sure it clean
    const firstName = firstNameInput.value.trim();
    const surname = surnameInput.value.trim();

    // Check if it is empty. If not it proceeds to try/catch method. If empty gives message and error
    if (!firstName || !surname) {
        messageElement.textContent = 'Please enter both first name and surname.';
        messageElement.className = 'message error';
        return;
    }

    try {
        // Wrapping adress to a variable
        const functionUrl = 'https://visitform-function.azurewebsites.net/api/visitor';
        
        // Fetches api to send HTTP POST request.
        const response = await fetch(functionUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                firstName: firstName,
                surname: surname 
            }),
        });


        // If success. Gives 200 OK message
        if (response.ok) {
            messageElement.textContent = 'Registration successful!';
            messageElement.className = 'message success';
            firstNameInput.value = '';
            surnameInput.value = '';
        } else { // If no success. Error message.
            const errorText = await response.text();
            messageElement.textContent = 'Registration failed. Please try again.';
            messageElement.className = 'message error';
            console.error('Error response:', errorText);
        }
    } catch (error) { // Most likely for not being connected with backend or database issue
        messageElement.textContent = 'An error occurred. Please try again later.';
        messageElement.className = 'message error';
        console.error('Error:', error);
    }
});