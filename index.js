const clientForm = document.getElementById('clientForm');


clientForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const clientName = document.getElementById("client").value;
    const clientEmail = document.getElementById("email").value;
    const clientPhone = document.getElementById("phone").value;

    const data = {
        name: clientName,
        email: clientEmail,
        phone: clientPhone
    };

    await fetch('http://localhost:3000/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
        .then(res => res.json())
        .then(response => {
            console.log(response);
            alert('Cliente agregado correctamente');
        })
        .catch(error => console.error('Error:', error));

    clientForm.reset()
});