document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = this.name.value;
  const email = this.email.value;
  const message = this.message.value;

  try {
    const response = await fetch("https://module5-api-backend.onrender.com/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Server error");
    }

    document.getElementById("responseMessage").innerHTML =
      data.response;

    this.reset();

  } catch (err) {
    document.getElementById("responseMessage").innerHTML =
      "Server error. Please try again later.";
    console.error(err);
  }
});
