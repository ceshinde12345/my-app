Pi.init({ version: "2.0", sandbox: true });

async function login() {
  try {
    const scopes = ['username'];
    const auth = await Pi.authenticate(scopes, function(){});
    document.getElementById('user').innerText = 'Namaskar, ' + auth.user.username;
  } catch (e) {
    document.getElementById('user').innerText = 'Pi Browser madhe open kara';
  }
}

login();
