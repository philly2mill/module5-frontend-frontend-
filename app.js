document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = this.name.value;
    const email = this.email.value;
    const message = this.message.value;
  
    // For now, just show response locally
    document.getElementById("responseMessage").innerHTML = 
      `Thank you, <strong>${name}</strong>! Your message has been received.`;
  
    // Clear form
    this.reset();
  });
  