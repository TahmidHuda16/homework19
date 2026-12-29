// Login Form Handling
const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');

loginForm.addEventListener('submit', function (event) {
  event.preventDefault();
  
  const email = document.getElementById('login-email').value.trim();
  
  loginMessage.style.color = '#00875a';
  loginMessage.textContent = `Logged in successfully as ${email}!`;
  
  loginForm.reset();
});

// Delete Form Handling
const deleteForm = document.getElementById('delete-form');
const deleteMessage = document.getElementById('delete-message');
const cancelDeleteLink = document.getElementById('cancel-delete');

deleteForm.addEventListener('submit', function (event) {
  event.preventDefault();
  
  const confirmText = document.getElementById('delete-confirm').value.trim();
  
  if (confirmText !== 'DELETE') {
    deleteMessage.style.color = '#ff0844';
    deleteMessage.textContent = 'Please type "DELETE" in all caps to confirm.';
    return;
  }

  const isConfirmed = confirm('Are you absolutely sure you want to delete your account?');
  
  if (isConfirmed) {
    deleteMessage.style.color = '#ff0844';
    deleteMessage.textContent = 'Account has been permanently deleted.';
    deleteForm.reset();
  }
});

// Cancel Link Handling
cancelDeleteLink.addEventListener('click', function (event) {
  event.preventDefault();
  deleteForm.reset();
  deleteMessage.textContent = '';
});
