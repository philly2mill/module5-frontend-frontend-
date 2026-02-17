document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault(); // Prevent default form submission

  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const message = this.message.value.trim();

  if (!name || !email || !message) {
    document.getElementById("responseMessage").innerHTML = "Please fill in all fields.";
    return;
  }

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

    // Display success message
    document.getElementById("responseMessage").innerHTML = `<strong>${data.response}</strong>`;

    // Clear form
    this.reset();

  } catch (err) {
    document.getElementById("responseMessage").innerHTML =
      "Server error. Please try again later.";
    console.error("Error submitting form:", err);
  }
});
