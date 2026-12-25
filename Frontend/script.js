/* DASHBOARD MOBILE MENU */
let currentFilter = "All";
const menuBtn = document.querySelector(".mobile-menu");

const sidebar = document.querySelector("#sidebar");

if(menuBtn && sidebar){

    menuBtn.addEventListener("click", () => {

        sidebar.classList.toggle("showSidebar");

    });

}

/* WEBSITE MOBILE MENU */

const mobileNav = document.querySelector(".mobile-nav");

const menu = document.querySelector("#menu");

if(mobileNav && menu){

    mobileNav.addEventListener("click", () => {

        menu.classList.toggle("showMenu");

    });

}

/* CONNECT BACKEND */

async function getMessage(){

    try{

        const response = await fetch("http://localhost:5000/api/message");

        const data = await response.json();

        document.getElementById("backendMessage").innerText = data.message;

    }

    catch(error){

        document.getElementById("backendMessage").innerText =
        "Backend connection failed";

        console.log(error);
    }

}
/* BOOK EVENT */

const bookingForm = document.getElementById("bookingForm");

if(bookingForm){

bookingForm.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const bookingData = {

        name:document.getElementById("name").value,

        eventType:document.getElementById("eventType").value,

        eventDate:document.getElementById("eventDate").value,

        budget:document.getElementById("budget").value,

        location:document.getElementById("location").value,

        userEmail:localStorage.getItem("email")

    };

    const response = await fetch("http://localhost:5000/api/book-event",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(bookingData)

    });

    const data = await response.json();

    alert(data.message);

});

}
/* REGISTER USER */

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const userData = {

        name:document.getElementById("registerName").value,

        email:document.getElementById("registerEmail").value,

        password:document.getElementById("registerPassword").value

    };

    const response = await fetch("http://localhost:5000/api/register",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(userData)

    });

    const data = await response.json();

    alert(data.message);

});

}
/* LOGIN USER */

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const loginData = {

        email:document.getElementById("loginEmail").value,

        password:document.getElementById("loginPassword").value

    };

    const response = await fetch("http://localhost:5000/api/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(loginData)

    });

    const data = await response.json();

    alert(data.message);

    if(data.message === "Login Successful ✅"){
localStorage.setItem("token", data.token);
localStorage.setItem("role", data.role);
localStorage.setItem("email", loginData.email);
/* ROLE BASED REDIRECT */

if(data.role === "admin"){

    window.location.href =
    "dashboard-admin.html";

}

else if(data.role === "manager"){

    window.location.href =
    "dashboard-manager.html";

}

else if(data.role === "worker"){

    window.location.href =
    "dashboard-worker.html";

}

else{

    window.location.href =
    "dashboard-user.html";

}

}

});

}
/* LOAD PROFILE */

async function loadProfile(){

    const token = localStorage.getItem("token");

    if(!token) return;

    const response = await fetch(

        "http://localhost:5000/api/profile",

        {

            headers:{

                authorization:token

            }

        }

    );

    const data = await response.json();

    const welcomeText = document.getElementById("welcomeText");

    if(welcomeText){

        welcomeText.innerHTML =
        `Welcome Back ${data.name} 👋`;

localStorage.setItem(
"profileName",
data.name
);

}

}

loadProfile();
/* LOGOUT */

const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

logoutBtn.addEventListener("click", ()=>{

    localStorage.removeItem("token");

    alert("Logged Out Successfully");

    window.location.href = "login.html";

});

}
/* LOAD BOOKINGS */

async function loadBookings(){

    const bookingsContainer = document.getElementById("bookingsContainer");

    if(!bookingsContainer) return;

    const response = await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=${localStorage.getItem("role")}`

);

    const bookings = await response.json();
const searchInput = document.getElementById("searchInput");
const statusFilter =
document.getElementById(
"statusFilter"
);
let filteredBookings = bookings;
/* SORT BOOKINGS */

const sortValue =
document.getElementById("sortBookings")?.value;

if(sortValue === "latest"){

    filteredBookings.sort((a,b)=>{

        return new Date(b.eventDate) -
        new Date(a.eventDate);

    });

}

if(sortValue === "oldest"){

    filteredBookings.sort((a,b)=>{

        return new Date(a.eventDate) -
        new Date(b.eventDate);

    });

}

if(sortValue === "highBudget"){

    filteredBookings.sort((a,b)=>{

        return b.budget - a.budget;

    });

}

if(sortValue === "lowBudget"){

    filteredBookings.sort((a,b)=>{

        return a.budget - b.budget;

    });

}
if(statusFilter &&
statusFilter.value !== "All"){

filteredBookings =
filteredBookings.filter((booking)=>{

return booking.status ===
statusFilter.value;

});

}
if(currentFilter !== "All"){

    filteredBookings = filteredBookings.filter((booking)=>{

        return booking.status === currentFilter;

    });

}
if(searchInput){

    filteredBookings = bookings.filter((booking)=>{

        return booking.eventType
        .toLowerCase()
        .includes(searchInput.value.toLowerCase());

    });

}
    bookingsContainer.innerHTML = "";
    if(filteredBookings.length === 0){


bookingsContainer.innerHTML = `

<div class="empty-state">

<i class="fa-solid fa-calendar-xmark"></i>

<h2>

No Events Found

</h2>

<p>

You currently have no bookings available.
Start planning your first premium event with Quivic.

</p>

<a href="booking.html">

Book Your First Event

</a>

</div>

`;

return;

}
    filteredBookings.forEach((booking)=>{

        bookingsContainer.innerHTML += `

        <div class="booking-row">

            <div>${booking.eventType}</div>

            <div>${booking.eventDate}</div>

            <div>₹${booking.budget}</div>

            <div>

               <div class="booking-actions">

<select
class="status-dropdown ${booking.status.toLowerCase()}"
onchange="updateStatus('${booking._id}', this.value)"
>
<option value="Pending"
${booking.status === "Pending" ? "selected" : ""}>
Pending
</option>

<option value="Confirmed"
${booking.status === "Confirmed" ? "selected" : ""}>
Confirmed
</option>

<option value="Completed"
${booking.status === "Completed" ? "selected" : ""}>
Completed
</option>

<option value="Cancelled"
${booking.status === "Cancelled" ? "selected" : ""}>
Cancelled
</option>

</select>
<select
class="manager-select"

onchange="assignManager(
'${booking._id}',
this.value
)">

<option value="">

Assign Manager

</option>

<option value="manager@gmail.com">

Manager 1

</option>

<option value="manager2@gmail.com">

Manager 2

</option>

</select>
<div class="action-buttons">

<button class="delete-btn"
onclick="deleteBooking('${booking._id}')">
Delete
</button>

<button class="edit-btn"
onclick="editBooking('${booking._id}')">
Edit
</button>

</div>

</div>
            </div>

        </div>

        `;

    });

}

loadBookings();
/* SEARCH BOOKINGS */

function searchBookings(){

    const input =
    document.getElementById("searchInput").value.toLowerCase();

    const rows =
    document.querySelectorAll(".booking-row");

    rows.forEach((row)=>{

        const text = row.innerText.toLowerCase();

        if(text.includes(input)){

            row.style.display = "table-row";

        }

        else{

            row.style.display = "none";

        }

    });

}
async function loadAnalytics() {

    try {

        const response = await fetch("http://localhost:5000/api/analytics");

        const data = await response.json();

        document.getElementById("totalBookings").innerText =
        data.totalBookings;

        document.getElementById("totalUsers").innerText =
        data.totalUsers;
document.getElementById("dashboardBookings").innerText =
data.totalBookings;

document.getElementById("dashboardRevenue").innerText =
"₹" + data.totalRevenue;

document.getElementById("dashboardUpcoming").innerText =
data.totalBookings;
    } catch (error) {

        console.log(error);

    }

}

loadAnalytics();
/* SEARCH BOOKINGS */

const searchBooking = document.getElementById("searchBooking");

if(searchBooking){

searchBooking.addEventListener("input", ()=>{

    loadBookings();

});

}
/* DELETE BOOKING */

async function deleteBooking(id){

    try{

        await fetch(

            `http://localhost:5000/api/bookings/${id}`,

            {

                method:"DELETE"

            }

        );

        showToast("Booking Deleted ✅");

        loadBookings();

        loadAnalytics();

    }

    catch(error){

        console.log(error);

    }

}

/* EDIT BOOKING */

async function editBooking(id){

    const newEvent = prompt(

        "Enter New Event Name"

    );

    if(!newEvent) return;

    try{

        await fetch(

            `http://localhost:5000/api/bookings/${id}`,

            {

                method:"PUT",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify({

                    eventType:newEvent

                })

            }

        );

        alert("Booking Updated");

        loadBookings();

    }

    catch(error){

        console.log(error);

    }

}
/* UPDATE STATUS */

async function updateStatus(id, status){

    try{

        await fetch(

            `http://localhost:5000/api/bookings/${id}`,

            {

                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    status:status
                })

            }

        );

        loadBookings();

    }

    catch(error){

        console.log(error);

    }

}
/* FILTER BOOKINGS */

function filterBookings(status){

    currentFilter = status;

    loadBookings();

}
/* EXPORT BOOKINGS */

async function exportBookings(){

    try{

        const response = await fetch(

            `http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=${localStorage.getItem("role")}`
        );

        const bookings = await response.json();

        const dataStr =
        JSON.stringify(bookings, null, 2);

        const blob = new Blob(

            [dataStr],

            { type:"application/json" }

        );

        const url =
        window.URL.createObjectURL(blob);

        const a =
        document.createElement("a");

        a.href = url;

        a.download = "quivic-bookings.json";

        a.click();

        window.URL.revokeObjectURL(url);

    }

    catch(error){

        console.log(error);

    }

}
/* DARK MODE */

const themeToggle =
document.getElementById("themeToggle");

/* LOAD SAVED THEME */

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");

    if(themeToggle){

        themeToggle.innerText = "☀️ Light Mode";

    }

}

if(themeToggle){

themeToggle.addEventListener("click", ()=>{

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme", "dark");

        themeToggle.innerText = "☀️ Light Mode";

    }

    else{

        localStorage.setItem("theme", "light");

        themeToggle.innerText = "🌙 Dark Mode";

    }

});

}
/* BOOKING CHART */

async function loadChart(){

    try{

        const response = await fetch(

           `http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=${localStorage.getItem("role")}`

        );

        const bookings = await response.json();

        const labels =
        bookings.map((booking)=> booking.eventType);

        const budgets =
        bookings.map((booking)=> booking.budget);

        const ctx =
        document.getElementById("bookingChart");

        if(!ctx) return;

        new Chart(ctx, {

            type:"bar",

            data:{

                labels:labels,

                datasets:[{

                    label:"Event Budget",

                    data:budgets,

                    borderWidth:1

                }]

            },

            options:{

                responsive:true

            }

        });

    }

    catch(error){

        console.log(error);

    }

}

loadChart();
/* ROLE PROTECTION */

function protectDashboard(requiredRole){

    const role =
    localStorage.getItem("role");

    if(role !== requiredRole){

        alert("Access Denied ❌");

        window.location.href =
        "login.html";

    }

}
/* ADMIN LOGIN */

const adminLoginForm =
document.getElementById("adminLoginForm");

if(adminLoginForm){

adminLoginForm.addEventListener("submit",

async (e)=>{

e.preventDefault();

const email =
document.getElementById("adminEmail").value;

const password =
document.getElementById("adminPassword").value;

try{

const response = await fetch(

"http://localhost:5000/api/login",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email,
password

})

}

);

const data =
await response.json();

if(data.role !== "admin"){

alert("Access Denied ❌");

return;

}

localStorage.setItem("token", data.token);

localStorage.setItem("role", data.role);
localStorage.setItem("email", email);
window.location.href =
"dashboard-admin.html";

}

catch(error){

console.log(error);

}

});

}
/* EVENT MANAGER LOGIN */

const managerLoginForm =
document.getElementById("managerLoginForm");

if(managerLoginForm){

managerLoginForm.addEventListener("submit",

async (e)=>{

e.preventDefault();

const email =
document.getElementById("managerEmail").value;

const password =
document.getElementById("managerPassword").value;

try{

const response = await fetch(

"http://localhost:5000/api/login",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email,
password

})

}

);

const data =
await response.json();

if(data.role !== "manager"){

alert("Access Denied ❌");

return;

}

localStorage.setItem("token", data.token);

localStorage.setItem("role", data.role);
localStorage.setItem("email", email);
window.location.href =
"dashboard-manager.html";

}

catch(error){

console.log(error);

}

});

}
/* WORKER LOGIN */

const workerLoginForm =
document.getElementById("workerLoginForm");

if(workerLoginForm){

workerLoginForm.addEventListener("submit",

async (e)=>{

e.preventDefault();

const email =
document.getElementById("workerEmail").value;

const password =
document.getElementById("workerPassword").value;

try{

const response = await fetch(

"http://localhost:5000/api/login",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email,
password

})

}

);

const data =
await response.json();

if(data.role !== "worker"){

alert("Access Denied ❌");

return;

}

localStorage.setItem("token", data.token);

localStorage.setItem("role", data.role);
localStorage.setItem("email", email);

window.location.href =
"dashboard-worker.html";

}

catch(error){

console.log(error);

}

});

}
/* LOAD USERS */

async function loadUsers(){

    const usersContainer =
    document.getElementById("usersContainer");

    if(!usersContainer) return;

    try{

        const response = await fetch(

            "http://localhost:5000/api/users"

        );

        const users = await response.json();

        usersContainer.innerHTML = "";

        let managers = 0;
        let workers = 0;

        users.forEach((user)=>{

            if(user.role === "manager"){

                managers++;

            }

            if(user.role === "worker"){

                workers++;

            }

            usersContainer.innerHTML += `

            <div class="booking-row">

            <div>${user.name}</div>

            <div>${user.email}</div>

            <div>

            <span class="role-badge role-${user.role}">

            ${user.role}

            </span>

            </div>

            <div>

        <select onchange="changeRole('${user._id}', this.value)">

<option value="user">

User

</option>

<option value="manager">

Event Manager

</option>

<option value="worker">

Worker

</option>

<option value="admin">

Admin

</option>

</select>

            </div>

            </div>

            `;

        });

        document.getElementById("totalUsers")
        .innerText = users.length;

        document.getElementById("managerCount")
        .innerText = managers;

        document.getElementById("workerCount")
        .innerText = workers;

    }

    catch(error){

        console.log(error);

    }

}

loadUsers();
/* USER REGISTER */

const userRegisterForm =
document.getElementById("userRegisterForm");

if(userRegisterForm){

userRegisterForm.addEventListener("submit",

async (e)=>{

e.preventDefault();

const name =
document.getElementById("userName").value;

const email =
document.getElementById("userEmail").value;

const password =
document.getElementById("userPassword").value;

try{

const response = await fetch(

"http://localhost:5000/api/register",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

name,
email,
password

})

}

);

const data =
await response.json();

alert(data.message);

}

catch(error){

console.log(error);

}

});

}

/* USER LOGIN */

const userLoginForm =
document.getElementById("userLoginForm");

if(userLoginForm){

userLoginForm.addEventListener("submit",

async (e)=>{

e.preventDefault();

const email =
document.getElementById("loginUserEmail").value;

const password =
document.getElementById("loginUserPassword").value;

try{

const response = await fetch(

"http://localhost:5000/api/login",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email,
password

})

}

);

const data =
await response.json();

if(data.role !== "user"){

alert("Access Denied ❌");

return;

}

localStorage.setItem("token", data.token);

localStorage.setItem("role", data.role);
localStorage.setItem("email", email);

window.location.href =
"dashboard-user.html";

}

catch(error){

console.log(error);

}

});

}
/* CHANGE ROLE */

async function changeRole(id, role){

    try{

        await fetch(

            `http://localhost:5000/api/users/${id}`,

            {

                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    role:role

                })

            }

        );

        loadUsers();

        alert("Role Updated ✅");

    }

    catch(error){

        console.log(error);

    }

}
/* ASSIGN EVENT MANAGER */

async function assignManager(id, managerEmail){

    try{

        await fetch(

`http://localhost:5000/api/assign-manager/${id}`,

            {

                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    assignedManager:managerEmail

                })

            }

        );

        showToast("Manager Assigned Successfully ✅");

        loadBookings();

    }

    catch(error){

        console.log(error);

    }

}
/* LOAD MANAGER BOOKINGS */

async function loadManagerBookings(){

    const container =
    document.getElementById(
        "managerBookingsContainer"
    );

    if(!container) return;

    try{

        const response = await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=manager`

        );

        const bookings =
        await response.json();

        container.innerHTML = "";

        let pending = 0;
        let completed = 0;

        bookings.forEach((booking)=>{

            if(booking.status === "Pending"){

                pending++;

            }

            if(booking.status === "Completed"){

                completed++;

            }

            container.innerHTML += `

            <div class="booking-row">

            <div>${booking.eventType}</div>

            <div>${booking.eventDate}</div>

            <div>₹${booking.budget}</div>

            <div>

<select
class="status-dropdown ${booking.status.toLowerCase()}"

onchange="updateStatus(
'${booking._id}',
this.value
)">

<option value="Pending"
${booking.status === "Pending" ? "selected" : ""}>
Pending
</option>

<option value="Confirmed"
${booking.status === "Confirmed" ? "selected" : ""}>
Confirmed
</option>

<option value="Completed"
${booking.status === "Completed" ? "selected" : ""}>
Completed
</option>

<option value="Cancelled"
${booking.status === "Cancelled" ? "selected" : ""}>
Cancelled
</option>

</select>
<select
class="worker-select"

onchange="assignWorker(
'${booking._id}',
this.value,
document.getElementById(
'task-${booking._id}'
).value
)">

<option value="">

Assign Worker

</option>

<option value="worker@gmail.com">

Worker 1

</option>

<option value="worker2@gmail.com">

Worker 2

</option>

</select>

<select
id="task-${booking._id}"
class="task-select">

<option value="Decoration">

Decoration

</option>

<option value="Photography">

Photography

</option>

<option value="Catering">

Catering

</option>

<option value="Lighting">

Lighting

</option>

<option value="Music">

Music

</option>

<option value="Security">

Security

</option>

</select>
            </div>

            </div>

            `;

        });

document.getElementById(
"managerTotalEvents"
).innerText = bookings.length;

document.getElementById(
"managerPendingEvents"
).innerText = pending;

document.getElementById(
"managerCompletedEvents"
).innerText = completed;

    }

    catch(error){

        console.log(error);

    }

}

loadManagerBookings();
/* ASSIGN WORKER */

async function assignWorker(

id,

workerEmail,

task

){

    try{

        await fetch(

`http://localhost:5000/api/assign-worker/${id}`,

            {

                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    assignedWorker:workerEmail,

                    workerTask:task

                })

            }

        );

        showToast("Worker Assigned Successfully ✅");

        loadManagerBookings();

    }

    catch(error){

        console.log(error);

    }

}
/* LOAD WORKER TASKS */

async function loadWorkerTasks(){

    const container =
    document.getElementById(
        "workerTasksContainer"
    );

    if(!container) return;

    try{

        const response = await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=worker`

        );

        const bookings =
        await response.json();

        container.innerHTML = "";

        bookings.forEach((booking)=>{

            container.innerHTML += `

<div class="task-card">

<h3>${booking.eventType}</h3>

<p>

Task:
${booking.workerTask}

</p>

<p>

Date:
${booking.eventDate}

</p>

<p>

Budget:
₹${booking.budget}

</p>

<p>

Status:
${booking.status}

</p>

</div>

`;

        });

    }

    catch(error){

        console.log(error);

    }

}

loadWorkerTasks();
/* LOAD ADMIN ANALYTICS */

async function loadAdminAnalytics(){

try{

const bookingsResponse =
await fetch(
"http://localhost:5000/api/bookings?role=admin"
);

const bookings =
await bookingsResponse.json();

const usersResponse =
await fetch(
"http://localhost:5000/api/users"
);

const users =
await usersResponse.json();

let managers = 0;
let workers = 0;
let completed = 0;
let pending = 0;
let confirmed = 0;

users.forEach((user)=>{

if(user.role === "manager"){

managers++;

}

if(user.role === "worker"){

workers++;

}

});

bookings.forEach((booking)=>{

if(booking.status === "Completed"){

completed++;

}

if(booking.status === "Pending"){

pending++;

}

if(booking.status === "Confirmed"){

confirmed++;

}

});

document.getElementById(
"analyticsBookings"
).innerText = bookings.length;

document.getElementById(
"analyticsUsers"
).innerText = users.length;

document.getElementById(
"analyticsManagers"
).innerText = managers;

document.getElementById(
"analyticsWorkers"
).innerText = workers;

document.getElementById(
"completedEvents"
).innerText = completed;

document.getElementById(
"pendingEvents"
).innerText = pending;

document.getElementById(
"confirmedEvents"
).innerText = confirmed;

}

catch(error){

console.log(error);

}

}
/* LOAD MANAGERS ADMIN */

async function loadManagersAdmin(){

const container =
document.getElementById(
"managersContainer"
);

if(!container) return;

try{

const usersResponse =
await fetch(
"http://localhost:5000/api/users"
);

const users =
await usersResponse.json();

const bookingsResponse =
await fetch(
"http://localhost:5000/api/bookings?role=admin"
);

const bookings =
await bookingsResponse.json();

const managers =
users.filter(
(user)=> user.role === "manager"
);

container.innerHTML = "";

managers.forEach((manager)=>{

const assignedEvents =
bookings.filter(

(booking)=>

booking.assignedManager ===
manager.email

).length;

container.innerHTML += `

<div class="manager-card">

<div class="manager-top">

<div class="manager-avatar">

${manager.name.charAt(0)}

</div>

<div class="manager-info">

<h2>
${manager.name}
</h2>

<p>
${manager.email}
</p>

</div>

</div>

<div class="manager-stats">

<div class="manager-stat-box">

<h3>
${assignedEvents}
</h3>

<p>
Assigned Events
</p>

</div>

<div class="manager-stat-box">

<h3>
Active
</h3>

<p>
Current Status
</p>

</div>

</div>

<div class="manager-status">

Verified Manager ✅

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* LOAD WORKERS ADMIN */

async function loadWorkersAdmin(){

const container =
document.getElementById(
"workersContainer"
);

if(!container) return;

try{

const usersResponse =
await fetch(
"http://localhost:5000/api/users"
);

const users =
await usersResponse.json();

const bookingsResponse =
await fetch(
"http://localhost:5000/api/bookings?role=admin"
);

const bookings =
await bookingsResponse.json();

const workers =
users.filter(
(user)=> user.role === "worker"
);

container.innerHTML = "";

workers.forEach((worker)=>{

const assignedTasks =
bookings.filter(

(booking)=>

booking.assignedWorker ===
worker.email

).length;

container.innerHTML += `

<div class="worker-card">

<div class="worker-top">

<div class="worker-avatar">

${worker.name.charAt(0)}

</div>

<div class="worker-info">

<h2>
${worker.name}
</h2>

<p>
${worker.email}
</p>

</div>

</div>

<div class="worker-stats">

<div class="worker-stat-box">

<h3>
${assignedTasks}
</h3>

<p>
Assigned Tasks
</p>

</div>

<div class="worker-stat-box">

<h3>
Active
</h3>

<p>
Availability
</p>

</div>

</div>

<div class="worker-status">

Operational Worker ✅

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* LOAD MANAGER WORKERS */

async function loadManagerWorkers(){

const container =
document.getElementById(
"managerWorkersContainer"
);

if(!container) return;

try{

const bookingsResponse =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=manager`

);

const bookings =
await bookingsResponse.json();

container.innerHTML = "";

const workerMap = {};

bookings.forEach((booking)=>{

if(booking.assignedWorker){

if(!workerMap[booking.assignedWorker]){

workerMap[booking.assignedWorker] = [];

}

workerMap[booking.assignedWorker]
.push(booking);

}

});

Object.keys(workerMap).forEach((worker)=>{

const workerBookings =
workerMap[worker];

container.innerHTML += `

<div class="worker-card">

<div class="worker-top">

<div class="worker-avatar">

${worker.charAt(0).toUpperCase()}

</div>

<div class="worker-info">

<h2>
${worker}
</h2>

<p>
Assigned Workforce
</p>

</div>

</div>

<div class="worker-stats">

<div class="worker-stat-box">

<h3>
${workerBookings.length}
</h3>

<p>
Assigned Events
</p>

</div>

<div class="worker-stat-box">

<h3>
Active
</h3>

<p>
Status
</p>

</div>

</div>

<div class="worker-status">

Operational Worker ✅

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* LOAD MANAGER PROGRESS */

async function loadProgressManager(){

const container =
document.getElementById(
"progressContainer"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=manager`

);

const bookings =
await response.json();

container.innerHTML = "";

bookings.forEach((booking)=>{

let progress = 20;

if(booking.status === "Confirmed"){

progress = 60;

}

if(booking.status === "Completed"){

progress = 100;

}

container.innerHTML += `

<div class="progress-card">

<h2>
${booking.eventType}
</h2>

<p>

Client:
${booking.name}

</p>

<p>

Date:
${booking.eventDate}

</p>

<p>

Budget:
₹${booking.budget}

</p>

<div class="progress-bar">

<div
class="progress-fill"
style="width:${progress}%">
</div>

</div>

<div class="progress-percent">

${progress}% Completed

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* LOAD MANAGER QUOTATIONS */

async function loadManagerQuotations(){

const container =
document.getElementById(
"quotationContainer"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=manager`

);

const bookings =
await response.json();

container.innerHTML = "";

bookings.forEach((booking)=>{

const suggestedQuote =
Math.floor(
booking.budget * 1.15
);

container.innerHTML += `

<div class="quotation-card">

<h2>
${booking.eventType}
</h2>

<p>

Client:
${booking.name}

</p>

<p>

Date:
${booking.eventDate}

</p>

<p>

Requested Budget:
₹${booking.budget}

</p>

<div class="quote-budget">

Suggested Quotation:
₹${suggestedQuote}

</div>

<div class="quote-status">

Quotation Pending Approval

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* LOAD MANAGER MESSAGES */

async function loadManagerMessages(){

const container =
document.getElementById(
"managerMessagesContainer"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=manager`

);

const bookings =
await response.json();

container.innerHTML = "";

bookings.forEach((booking)=>{

container.innerHTML += `

<div class="message-card">

<div class="message-top">

<div class="message-avatar">

${booking.name.charAt(0)}

</div>

<div class="message-info">

<h2>
${booking.name}
</h2>

<p>
${booking.eventType}
</p>

</div>

</div>

<div class="message-preview">

Hello Manager, I wanted to discuss event arrangements and budget planning for the upcoming event.

</div>

<div class="message-status">

Unread Messages

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* LOAD MY EVENTS */

async function loadMyEvents(){

const container =
document.getElementById(
"myEventsContainer"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=user`

);

const bookings =
await response.json();

container.innerHTML = "";

bookings.forEach((booking)=>{

container.innerHTML += `

<div class="event-card">

<h2>
${booking.eventType}
</h2>

<p>

Date:
${booking.eventDate}

</p>

<p>

Budget:
₹${booking.budget}

</p>

<p>

Assigned Manager:
${booking.assignedManager || "Pending Assignment"}

</p>

<div class="event-status ${booking.status.toLowerCase()}">

${booking.status}

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* LOAD BUDGET OVERVIEW */

async function loadBudgetOverview(){

const container =
document.getElementById(
"budgetEventsContainer"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=user`

);

const bookings =
await response.json();

container.innerHTML = "";

let totalBudget = 0;
let completedBudget = 0;

bookings.forEach((booking)=>{

totalBudget += booking.budget;

if(booking.status === "Completed"){

completedBudget += booking.budget;

}

container.innerHTML += `

<div class="budget-event-card">

<h2>
${booking.eventType}
</h2>

<p>

Date:
${booking.eventDate}

</p>

<p>

Budget:
₹${booking.budget}

</p>

<p>

Status:
${booking.status}

</p>

</div>

`;

});

document.getElementById(
"totalBudget"
).innerText = `₹${totalBudget}`;

document.getElementById(
"completedBudget"
).innerText = `₹${completedBudget}`;

document.getElementById(
"activeEvents"
).innerText = bookings.length;

}

catch(error){

console.log(error);

}

}
/* LOAD USER PROFILE */

function loadUserProfile(){

const email =
localStorage.getItem("email");

document.getElementById(
"profileEmail"
).innerText = email;

const savedName =
localStorage.getItem("profileName");

const savedPhone =
localStorage.getItem("profilePhone");

const savedCity =
localStorage.getItem("profileCity");

const savedBudget =
localStorage.getItem("profileBudget");

if(savedName){

document.getElementById(
"profileName"
).innerText = savedName;

document.getElementById(
"editName"
).value = savedName;

}

if(savedPhone){

document.getElementById(
"editPhone"
).value = savedPhone;

}

if(savedCity){

document.getElementById(
"editCity"
).value = savedCity;

}

if(savedBudget){

document.getElementById(
"editBudget"
).value = savedBudget;

}

}

/* SAVE USER PROFILE */

function saveUserProfile(){

const name =
document.getElementById(
"editName"
).value;

const phone =
document.getElementById(
"editPhone"
).value;

const city =
document.getElementById(
"editCity"
).value;

const budget =
document.getElementById(
"editBudget"
).value;

localStorage.setItem(
"profileName",
name
);

localStorage.setItem(
"profilePhone",
phone
);

localStorage.setItem(
"profileCity",
city
);

localStorage.setItem(
"profileBudget",
budget
);

document.getElementById(
"profileName"
).innerText = name;

showToast("Profile Updated Successfully ✅");

}
/* LOAD USER MESSAGES */

async function loadUserMessages(){

const container =
document.getElementById(
"userMessagesContainer"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=user`

);

const bookings =
await response.json();

container.innerHTML = "";

bookings.forEach((booking)=>{

container.innerHTML += `

<div class="message-card">

<div class="message-top">

<div class="message-avatar">

${booking.assignedManager
? booking.assignedManager.charAt(0).toUpperCase()
: "M"}

</div>

<div class="message-info">

<h2>

${booking.assignedManager
|| "Manager Pending"}

</h2>

<p>

${booking.eventType}

</p>

</div>

</div>

<div class="message-preview">

Hello! Your event planning process is active. Feel free to discuss requirements, venue ideas and arrangements here.

</div>

<div class="message-status">

New Conversation

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* LOAD WORKER TASKS PAGE */

async function loadWorkerTasksPage(){

const container =
document.getElementById(
"workerTasksPageContainer"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=worker`

);

const bookings =
await response.json();

container.innerHTML = "";

bookings.forEach((booking)=>{

container.innerHTML += `

<div class="worker-task-card">

<h2>
${booking.eventType}
</h2>

<p>

Task:
${booking.workerTask}

</p>

<p>

Date:
${booking.eventDate}

</p>

<p>

Budget:
₹${booking.budget}

</p>

<p>

Assigned Manager:
${booking.assignedManager}

</p>

<div class="worker-task-badge">

${booking.status}

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* MARK ATTENDANCE */

function markAttendance(){

const today =
new Date().toLocaleDateString();

localStorage.setItem(
"attendanceStatus",
"Present ✅"
);

let attendanceHistory =
JSON.parse(

localStorage.getItem(
"attendanceHistory"
)

) || [];

attendanceHistory.unshift(

`Present marked on ${today}`

);

localStorage.setItem(

"attendanceHistory",

JSON.stringify(attendanceHistory)

);

document.getElementById(
"attendanceStatus"
).innerText = "Present ✅";

loadAttendanceHistory();

}

/* LOAD ATTENDANCE HISTORY */

function loadAttendanceHistory(){

const historyContainer =
document.getElementById(
"attendanceHistory"
);

if(!historyContainer) return;

const attendanceHistory =
JSON.parse(

localStorage.getItem(
"attendanceHistory"
)

) || [];

const savedStatus =
localStorage.getItem(
"attendanceStatus"
);

if(savedStatus){

document.getElementById(
"attendanceStatus"
).innerText = savedStatus;

}

historyContainer.innerHTML = "";

attendanceHistory.forEach((item)=>{

historyContainer.innerHTML += `

<div class="history-item">

${item}

</div>

`;

});

}
/* UPLOAD WORK PROOF */

function uploadWorkProof(){

const title =
document.getElementById(
"uploadTitle"
).value;

const description =
document.getElementById(
"uploadDescription"
).value;

if(!title || !description){

alert(
"Please fill all fields"
);

return;

}

let uploads =
JSON.parse(

localStorage.getItem(
"workerUploads"
)

) || [];

uploads.unshift({

title,
description

});

localStorage.setItem(

"workerUploads",

JSON.stringify(uploads)

);

document.getElementById(
"uploadTitle"
).value = "";

document.getElementById(
"uploadDescription"
).value = "";

loadUploadHistory();

alert(
"Work Proof Uploaded ✅"
);

}

/* LOAD UPLOAD HISTORY */

function loadUploadHistory(){

const container =
document.getElementById(
"uploadHistoryContainer"
);

if(!container) return;

const uploads =
JSON.parse(

localStorage.getItem(
"workerUploads"
)

) || [];

container.innerHTML = "";

uploads.forEach((upload)=>{

container.innerHTML += `

<div class="upload-item">

<h3>
${upload.title}
</h3>

<p>
${upload.description}
</p>

</div>

`;

});

}
/* LOAD WORKER LOCATIONS */

async function loadWorkerLocations(){

const container =
document.getElementById(
"workerLocationsContainer"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=worker`

);

const bookings =
await response.json();

container.innerHTML = "";

bookings.forEach((booking)=>{

container.innerHTML += `

<div class="location-card">

<h2>
${booking.eventType}
</h2>

<p>

Venue:
${booking.location || "Venue Pending"}

</p>

<p>

Date:
${booking.eventDate}

</p>

<p>

Assigned Manager:
${booking.assignedManager}

</p>

<p>

Task:
${booking.workerTask}

</p>

<div class="location-badge">

Operational Site Assigned

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* PAGE ROLE SECURITY */

function securePage(requiredRole){

    const token = localStorage.getItem("token");

    const role = localStorage.getItem("role");

    if(!token){

        window.location.href = "login.html";

        return;

    }

    if(role !== requiredRole){

        alert("Unauthorized Access ❌");

        window.location.href = "login.html";

    }

}
/* ACTIVE SIDEBAR */

const currentPage =
window.location.pathname.split("/").pop();

const sidebarLinks =
document.querySelectorAll(".sidebar ul li a");

sidebarLinks.forEach((link)=>{

const parent =
link.parentElement;

parent.classList.remove("active");

if(link.getAttribute("href") === currentPage){

parent.classList.add("active");

}

});
/* LIVE ACTIVITY FEED */

async function loadActivityFeed(){

const container =
document.getElementById(
"activityFeed"
);

if(!container) return;

try{

const response =
await fetch(

`http://localhost:5000/api/bookings?email=${localStorage.getItem("email")}&role=user`

);

const bookings =
await response.json();

container.innerHTML = "";

bookings.slice(0,5).forEach((booking)=>{

container.innerHTML += `

<div class="activity-card">

<div class="activity-icon">

<i class="fa-solid fa-bolt"></i>

</div>

<div class="activity-content">

<h3>

${booking.eventType}

</h3>

<p>

Your booking is currently
${booking.status}.

</p>

<span>

${booking.eventDate}

</span>

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}
/* CUSTOM TOAST */

function showToast(message, type="success"){

const toast =
document.createElement("div");

toast.className = `toast ${type}`;

toast.innerHTML = `

<i class="fa-solid
${type === "success"
? "fa-circle-check"
: "fa-circle-xmark"}"></i>

${message}

`;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},400);

},3000);

}
/* PAGE LOADER */

window.addEventListener("load", ()=>{

const loader =
document.getElementById(
"pageLoader"
);

if(loader){

setTimeout(()=>{

loader.classList.add(
"hide-loader"
);

},1200);

}

});
/* LOAD REAL MANAGER CARDS */

async function loadRealManagers(){

const container =
document.getElementById(
"realManagersContainer"
);

if(!container) return;

try{

const response =
await fetch(
"http://localhost:5000/api/users"
);

const users =
await response.json();

const managers =
users.filter(
(user)=> user.role === "manager"
);

container.innerHTML = "";

managers.forEach((manager)=>{

container.innerHTML += `

<div class="real-manager-card">

<div class="real-manager-top">

<div class="real-manager-avatar">

${manager.name.charAt(0)}

</div>

<div>

<h2>

${manager.name}

</h2>

<p>

${manager.email}

</p>

</div>

</div>

<div class="manager-live-badge">

Verified Event Manager

</div>

</div>

`;

});

}

catch(error){

console.log(error);

}

}