function login() {
  const userId = document.getElementById('userId').value;
  const password = document.getElementById('password').value;
  if (userId.trim().toUpperCase() === 'TEST' && password.trim().toUpperCase() === 'TEST') {
    window.location.href = 'home.html';
  } else {
    alert('ユーザーIDとPWが間違っています');
  }
}
