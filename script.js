
const form = document.getElementById("citizenForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const mobile = document.getElementById("mobile").value;
    const service = document.getElementById("service").value;

    const result = document.getElementById("result");

    result.innerHTML = `
        <h3>Registration Successful!</h3>
        <p>Citizen Name: ${name}</p>
        <p>Mobile Number: ${mobile}</p>
        <p>Selected Service: ${service}</p>
        <p>Your registration has been received.</p>
    `;

    form.reset();

});
