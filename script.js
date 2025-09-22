document.getElementById('visitor-form').addEventListener('submit', async (event) => {
    event.preventDefault(); 

    const firstNameInput = document.getElementById('firstname');
    const surnameInput = document.getElementById('surname');
    const messageElement = document.getElementById('message');
    
    const firstName = firstNameInput.value.trim();
    const surname = surnameInput.value.trim();

    if (!firstName || !surname) {
        messageElement.textContent = 'Please enter both first name and surname.';
        messageElement.className = 'message error';
        return;
    }

    try {
        // Get your function URL from Azure Portal after deployment
        const functionUrl = 'https://visitform-function.azurewebsites.net/api/visitor';
        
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

        if (response.ok) {
            messageElement.textContent = 'Registration successful!';
            messageElement.className = 'message success';
            firstNameInput.value = '';
            surnameInput.value = '';
        } else {
            const errorText = await response.text();
            messageElement.textContent = 'Registration failed. Please try again.';
            messageElement.className = 'message error';
            console.error('Error response:', errorText);
        }
    } catch (error) {
        messageElement.textContent = 'An error occurred. Please try again later.';
        messageElement.className = 'message error';
        console.error('Error:', error);
    }
});