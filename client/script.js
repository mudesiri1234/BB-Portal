// ---------------- DONOR REGISTRATION ----------------
const donorForm = document.getElementById("donorForm");
if (donorForm) {
  donorForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const bloodGroup = document.getElementById("bloodGroup").value.trim();
    const location = document.getElementById("location").value.trim();
    const contact = document.getElementById("contact").value.trim();

    const donorMessage = document.getElementById("donorMessage");

    if (!name || !email || !password || !bloodGroup || !location || !contact) {
      donorMessage.textContent = "⚠️ Please fill all donor fields!";
      donorMessage.style.color = "red";
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/donors/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, bloodGroup, location, contact }),
      });

      const data = await res.json();
      if (res.ok) {
        donorMessage.textContent = "✅ Donor registered successfully!";
        donorMessage.style.color = "green";
        donorForm.reset();
      } else {
        donorMessage.textContent = "❌ Error: " + (data.error || "Registration failed");
        donorMessage.style.color = "red";
      }
    } catch (err) {
      console.error("Error registering donor:", err);
      donorMessage.textContent = "⚠️ Server error. Try again.";
      donorMessage.style.color = "red";
    }
  });
}

// ---------------- BLOOD REQUEST ----------------
const requestForm = document.getElementById("requestForm");
if (requestForm) {
  requestForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const patientName = document.getElementById("patientName").value.trim();
    const bloodGroup = document.getElementById("reqBloodGroup").value.trim();
    const location = document.getElementById("reqLocation").value.trim();
    const contact = document.getElementById("reqContact").value.trim();

    const requestMessage = document.getElementById("requestMessage");

    if (!patientName || !bloodGroup || !location || !contact) {
      requestMessage.textContent = "⚠️ Please fill all request fields!";
      requestMessage.style.color = "red";
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/requests/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patientName, bloodGroup, location, contact }),
      });

      const data = await res.json();
      if (res.ok) {
        requestMessage.textContent = "✅ Blood request submitted!";
        requestMessage.style.color = "green";
        requestForm.reset();
      } else {
        requestMessage.textContent = "❌ Error: " + (data.error || "Request failed");
        requestMessage.style.color = "red";
      }
    } catch (err) {
      console.error("Error submitting request:", err);
      requestMessage.textContent = "⚠️ Server error. Try again.";
      requestMessage.style.color = "red";
    }
  });
}
