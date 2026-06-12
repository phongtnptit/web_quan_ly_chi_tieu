async function signup() {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:3000/sign_up",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username,
                password
            })
        }
    );
    let data = await response.json();

    if (data.success) {

        alert(data.message);

        window.location.href = "Sign_in.html";

    } else {

        alert(data.message);
    }
}