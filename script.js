const form = document.querySelector(".form");

form.addEventListener("submit", async(event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const secondName = document.getElementById("secondName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const agree = document.getElementById("agree").checked;

    const userData = {
        name,
        secondName,
        phone,
        email,
        agree,
    };

    try {
        const response = await fetch("https://polinashneider.space/user", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
                "Authorization": "Bearer: Irinalukyanenko21",
            },
            body: JSON.stringify(userData),
        });


        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            const message =
                errorData.message || `Ошибка отправки: ${response.status}`;
            showNotification(message, "error");
            return;
        }


        showNotification("Данные успешно отправлены, спасибо! 💌", "success");
        form.reset();
    } catch (error) {

        console.error(error);
        showNotification("Произошла ошибка при отправке. Попробуй ещё раз.", "error");
    }
});



function showNotification(text, type = "success") {
    const div = document.createElement("div");
    div.className = `notification ${type}`;
    div.textContent = text;
    document.body.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 5000);

}