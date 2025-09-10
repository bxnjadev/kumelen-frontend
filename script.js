loginForm = document.getElementById('loginForm')

loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(loginForm);

    const rut = formData.get('rut');
    const password = formData.get('password');

    const credentials = {
        "rut": rut,
        "password": password
    };

    fetch('http://idonosob2.pythonanywhere.com/login',
        {
            method: "post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(credentials)
        }).then(response => response.json())
        .then(response => {
            console.log(response);
        });


})