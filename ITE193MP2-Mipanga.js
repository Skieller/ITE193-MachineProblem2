
let users = JSON.parse(localStorage.getItem("users"));
if (!users) {
    users = [{ username: "admin", password: "Admin@123" }];
    localStorage.setItem("users", JSON.stringify(users));
}


const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const messageDiv = document.getElementById('message');
const loginContainer = document.getElementById('login-container');
const dashboard = document.getElementById('dashboard');
const profileName = document.getElementById('profile-name');
const modal = document.getElementById('modal');


const passMsg = document.getElementById('pass-msg');
const oldPassInput = document.getElementById('old-pass');
const newPassInput = document.getElementById('new-pass');
const confirmPassInput = document.getElementById('confirm-pass');


document.getElementById('check-btn').onclick = () => {
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
};


document.getElementById('login-btn').onclick = () => {
    const user = usernameInput.value.trim();
    const pass = passwordInput.value;

    const found = users.find(u => u.username === user && u.password === pass);

    if (found) {
        messageDiv.textContent = "Login successful!";
        messageDiv.style.color = "green";
        loginContainer.style.display = "none";
        dashboard.style.display = "block";
        profileName.textContent = "👤 " + user;
        sessionStorage.setItem("currentUser", user);
    } else {
        messageDiv.textContent = "Invalid credentials";
        messageDiv.style.color = "red";
    }
};


document.getElementById('signup-btn').onclick = () => {
    const user = usernameInput.value.trim();
    const pass = passwordInput.value;

    if (!user || !pass) return alert("Enter username and password");
    if (users.find(u => u.username === user)) return alert("User exists");

    users.push({ username: user, password: pass });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created!");
};


document.getElementById('logout-btn').onclick = () => {
    dashboard.style.display = "none";
    loginContainer.style.display = "block";
    usernameInput.value = "";
    passwordInput.value = "";
};


document.getElementById('settings-btn').onclick = () => {
    const m = document.getElementById("settings-menu");
    m.style.display = m.style.display === "block" ? "none" : "block";
};


document.getElementById('change-pass-btn').onclick = () => modal.style.display = "flex";
document.getElementById('cancel-pass-btn').onclick = () => {
    modal.style.display = "none";
    passMsg.textContent = "";
};


function valid(p){
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(p);
}


document.getElementById('save-pass-btn').onclick = () => {
    const oldp = oldPassInput.value;
    const newp = newPassInput.value;
    const conf = confirmPassInput.value;

    const current = sessionStorage.getItem("currentUser");
    const i = users.findIndex(u => u.username === current);

    if (oldp !== users[i].password) return show("Wrong old password");
    if (!valid(newp)) return show("Weak password");
    if (newp !== conf) return show("Passwords mismatch");

    users[i].password = newp;
    localStorage.setItem("users", JSON.stringify(users));
    show("Password updated!", "green");
};

function show(text, color="red"){
    passMsg.textContent = text;
    passMsg.style.color = color;
}


const gifImg = document.getElementById('gif-img');
const gifInput = document.getElementById('gif-input');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let gifs = [gifImg.src];
let currentGifIndex = 0;

function updateControls(){
    prevBtn.disabled = currentGifIndex <= 0;
    nextBtn.disabled = currentGifIndex >= gifs.length - 1;
}

function showGif(index){
    if(index < 0 || index >= gifs.length) return;
    currentGifIndex = index;
    gifImg.src = gifs[currentGifIndex];
    updateControls();
}

prevBtn.onclick = () => showGif(currentGifIndex - 1);
nextBtn.onclick = () => showGif(currentGifIndex + 1);

gifInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(ev){
        // push data URL to gallery and show it
        gifs.push(ev.target.result);
        showGif(gifs.length - 1);
    };
    reader.readAsDataURL(file);
});


updateControls();