const apiURL = "http://localhost:4000/api";

document.getElementById('signupForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  axios.post(`${apiURL}/signup`, { name, email, password })
    .then(res => {
      alert("Signup successful!");
      window.location.href = "login.html";
    })
    .catch(err => {
      alert("Signup failed!");
      console.error(err);
    });
});
