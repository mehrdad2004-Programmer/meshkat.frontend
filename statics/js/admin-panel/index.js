document.addEventListener("DOMContentLoaded", function () {
    const submit = document.querySelector("#submit");

    submit.addEventListener('click', function (e) {
        const username = document.querySelector("#username")
        const password = document.querySelector("#password")
        e.preventDefault();
        fetch("http://localhost:8000/api/v1/users/login?username=" + username.value + "&password=" + password.value, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            }
        })
            .then(response => response.json())
            .then(data => {
                if (data.statuscode == 200) {
                    alert("خوش آمدید")
                } else {
                    alert("خطا در ورود")
                }
            })
    })

})