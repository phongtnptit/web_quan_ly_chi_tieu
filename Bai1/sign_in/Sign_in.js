async function signin() {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:3000/sign_in",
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

    const data = await response.json();
    if (data.success) {

        window.location.href = "../ui/homepage.html";

    } else {

        alert(data.message);

    }
    alert(data.message);

}

function goToSignUp() {
    window.location.href = "../sign_in/sign_up.html";
}