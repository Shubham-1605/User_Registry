var selectedGender = null;
const submitBtn = document.getElementById('submitBtn');
const nameError = document.getElementById('nameError');
const lastnameerror = document.getElementById('lastnameerror');
const emailError = document.getElementById('emailError');
const passError = document.getElementById('passError');
const confirmpasserror = document.getElementById('confirmpasserror');
const phoneError = document.getElementById('numbererror');
const doberror = document.getElementById("doberror");
const gendererror = document.getElementById("gendererror");

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();

    if (validateName() && validatelastname() && validatedob() && getGender() && validateEmail() && validatePhoneNumber() && validatePassword()) {

        const name = document.getElementById("name").value;
        const lastname = document.getElementById("Lastname").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const confirmpassword = document.getElementById("confirmpassword").value;
        const phonenumber = document.getElementById("phonenumber").value;
        const dob = document.getElementById("dob").value;
        const gender = selectedGender;

        let data = {
            "name": name, "lastname": lastname, "email": email,
            "gender": gender, "password": password, "confirmpassword": confirmpassword,
            "phonenumber": phonenumber, "dob": dob
        };

        let alldata = JSON.parse(localStorage.getItem("alldata"));
        if (!alldata) {
            localStorage.setItem("alldata", JSON.stringify([data]));
        } else {
            alldata.push(data);
            localStorage.setItem("alldata", JSON.stringify(alldata));
        }

        clearForm();
        showDetails(data);
        renderAllRecords();
    }
});

function showDetails(data) {
    document.querySelector('.container').style.display = 'none';
    document.getElementById('details-section').style.display = 'block';

    const genderIcon = data.gender === 'male' ? '👨' : '👩';
    const dobFormatted = new Date(data.dob).toLocaleDateString('en-IN', {
        day: '2-digit', month: 'long', year: 'numeric'
    });

    document.getElementById('details-card').innerHTML = `
        <div class="profile-icon">${genderIcon}</div>
        <h2 class="user-name">${data.name} ${data.lastname}</h2>
        <div class="details-grid">
            <div class="detail-item">
                <span class="detail-label"> First Name</span>
                <span class="detail-value">${data.name}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label"> Last Name</span>
                <span class="detail-value">${data.lastname}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label"> Date of Birth</span>
                <span class="detail-value">${dobFormatted}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">${genderIcon} Gender</span>
                <span class="detail-value">${data.gender.charAt(0).toUpperCase() + data.gender.slice(1)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label"> Email</span>
                <span class="detail-value">${data.email}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label"> Phone</span>
                <span class="detail-value">${data.phonenumber}</span>
            </div>
        </div>
    `;
}

function renderAllRecords() {
    const alldata = JSON.parse(localStorage.getItem("alldata")) || [];
    const tbody = document.getElementById('records-body');
    tbody.innerHTML = '';

    alldata.forEach((user, index) => {
        const dobFormatted = new Date(user.dob).toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric'
        });
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.lastname}</td>
            <td>${dobFormatted}</td>
            <td>${user.gender.charAt(0).toUpperCase() + user.gender.slice(1)}</td>
            <td>${user.email}</td>
            <td>${user.phonenumber}</td>
            <td><button class="delete-btn" onclick="deleteRecord(${index})">🗑️ Delete</button></td>
        `;
        tbody.appendChild(row);
    });

    document.getElementById('all-records-section').style.display =
        alldata.length > 0 ? 'block' : 'none';
}

function deleteRecord(index) {
    let alldata = JSON.parse(localStorage.getItem("alldata")) || [];
    alldata.splice(index, 1);
    localStorage.setItem("alldata", JSON.stringify(alldata));
    renderAllRecords();
}

function registerAnother() {
    document.querySelector('.container').style.display = 'block';
    document.getElementById('details-section').style.display = 'none';
}

function validateName() {
    let name = document.getElementById('name').value;
    if (name.length == "") { nameError.innerHTML = "Name is required"; return false; }
    if (name.length < 2) { nameError.innerHTML = "Write full Name"; return false; }
    nameError.innerHTML = ""; return true;
}

function validatelastname() {
    let lastname = document.getElementById("Lastname").value;
    if (lastname.length == "") { lastnameerror.innerHTML = "Last name is required"; return false; }
    lastnameerror.innerHTML = ""; return true;
}

function validatedob() {
    let dob = document.getElementById("dob").value;
    if (!dob) { doberror.innerHTML = "Date of birth is required"; return false; }
    doberror.innerHTML = ""; return true;
}

function getGender() {
    const genders = document.getElementsByName("gender");
    selectedGender = null;
    for (var i = 0; i < genders.length; i++) {
        if (genders[i].checked) { selectedGender = genders[i].value; break; }
    }
    if (!selectedGender) { gendererror.innerHTML = "No gender selected"; return false; }
    gendererror.innerHTML = ""; return true;
}

function validateEmail() {
    let email = document.getElementById('email').value;
    if (email.length == 0) { emailError.innerHTML = "Email is required"; return false; }
    if (!email.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)) {
        emailError.innerHTML = "Enter Valid Email"; return false;
    }
    emailError.innerHTML = ""; return true;
}

function validatePhoneNumber() {
    let phoneNumber = document.getElementById('phonenumber').value;
    if (phoneNumber === "") { phoneError.innerHTML = "Phone number is required"; return false; }
    if (phoneNumber.length != 10) { phoneError.innerHTML = "Phone number should be 10 digits"; return false; }
    phoneError.innerHTML = ""; return true;
}

function validatePassword() {
    let password = document.getElementById('password').value;
    let confirmpassword = document.getElementById('confirmpassword').value;
    if (password.length == 0) { passError.innerHTML = "Please fill password"; return false; }
    if (!password.match(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,30}$/)) {
        passError.innerHTML = "Password needs 1 Uppercase, 1 Lowercase, 1 Digit & 1 special character"; return false;
    }
    if (password != confirmpassword) { confirmpasserror.innerHTML = "Passwords are not same"; return false; }
    passError.innerHTML = ""; confirmpasserror.innerHTML = ""; return true;
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("Lastname").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("confirmpassword").value = "";
    document.getElementById("phonenumber").value = "";
    document.getElementById("dob").value = "";
    selectedGender = null;
    const genders = document.getElementsByName("gender");
    for (var i = 0; i < genders.length; i++) { genders[i].checked = false; }
    nameError.innerHTML = ""; lastnameerror.innerHTML = ""; emailError.innerHTML = "";
    passError.innerHTML = ""; confirmpasserror.innerHTML = ""; phoneError.innerHTML = "";
    doberror.innerHTML = ""; gendererror.innerHTML = "";
}


// ─── MODAL FUNCTIONS ──────────────────────────────────────────────────────────
function openModal() {
    const modal = document.getElementById('users-modal');
    modal.style.display = 'flex';
    renderModalUsers();
    document.body.style.overflow = 'hidden'; // prevent bg scroll
}

function closeModal() {
    document.getElementById('users-modal').style.display = 'none';
    document.body.style.overflow = '';
}

function closeModalOutside(event) {
    if (event.target === document.getElementById('users-modal')) {
        closeModal();
    }
}

function renderModalUsers() {
    const alldata = JSON.parse(localStorage.getItem("alldata")) || [];
    const modalBody = document.getElementById('modal-body');

    if (alldata.length === 0) {
        modalBody.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <h3 style="color:#555;margin-bottom:8px;">No users registered yet</h3>
                <p>Fill the form and submit to see registered users here.</p>
            </div>`;
        return;
    }

    let cardsHTML = `<p class="modal-count">Total registered: <strong>${alldata.length} user${alldata.length > 1 ? 's' : ''}</strong></p>`;
    cardsHTML += `<div class="user-cards-grid">`;

    alldata.forEach((user, index) => {
        const genderIcon = user.gender === 'male' ? '👨' : '👩';
        const dobFormatted = new Date(user.dob).toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric'
        });

        cardsHTML += `
        <div class="user-card">
            <button class="user-card-delete" onclick="deleteFromModal(${index})"> Remove</button>
            <div class="user-card-top">
                <div class="user-avatar">${genderIcon}</div>
                <div>
                    <div class="user-card-name">${user.name} ${user.lastname}</div>
                    <div class="user-card-gender">${user.gender}</div>
                </div>
            </div>
            <div class="user-card-info">
                <span> ${user.email}</span>
                <span> ${user.phonenumber}</span>
                <span> ${dobFormatted}</span>
            </div>
        </div>`;
    });

    cardsHTML += `</div>`;
    modalBody.innerHTML = cardsHTML;
}

function deleteFromModal(index) {
    let alldata = JSON.parse(localStorage.getItem("alldata")) || [];
    alldata.splice(index, 1);
    localStorage.setItem("alldata", JSON.stringify(alldata));
    renderModalUsers();         // refresh modal
    renderAllRecords();         // refresh table on details page too
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
});