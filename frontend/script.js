const apiURL = "http://localhost:4000/api";

document.getElementById('signupForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;



    axios.post(`${apiURL}/signup`, { name, email, password })
  .then(res => {
    alert("Signup successful!");
    window.location.href = "index.html";
  })
  .catch(err => {
    if (err.response && err.response.status === 403) {
      alert("This email is already registered. Please log in instead!");
    } else {
      alert("Signup failed! Please try again.");
    }
    console.error("Signup error:", err.response?.data || err);
  });

});
