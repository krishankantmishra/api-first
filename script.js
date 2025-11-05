const button = document.getElementById('get-user');
const userImage = document.getElementById('user-image');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email'); 
const mainBox = document.getElementById('user-container');

button.addEventListener('click', getUser);

button.addEventListener('click', () => {
  mainBox.style.display = 'block';
});

function getUser() {
  fetch('https://randomuser.me/api/')
    .then(response => response.json()) // Convert response to JSON
    .then(data => {
      const user = data.results[0];
      userImage.src = user.picture.large;
      userName.textContent = `${user.name.first} ${user.name.last}`;
      userEmail.textContent = user.email;
    })
    .catch(error => {
      console.error('Error:', error);
    });
}
