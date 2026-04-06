let hostels = [
    { 
        id: 1,
        name: "Sunrise Boys Hostel",
        city: "Delhi",
        price: 6000,
        image: "images/hostel1.jpeg"
    },
    { 
        id: 2,
        name: "Comfort Girls Hostel",
        city: "Noida",
        price: 7000,
        image: "images/hostel2.jpg"
    },
    { 
        id: 3,
        name: "Metro Co-ed Hostel",
        city: "Gurgaon",
        price: 5500,
        image: "images/hostel3.webp"
    }
];


// ---- Load Hostel Cards ----
function loadHostels() {
    let container = document.getElementById("hostelList");
    container.innerHTML = "";

    hostels.forEach(h => {
        container.innerHTML += `
            <div class="card">
                <img src="${h.image}" alt="">
                <div class="card-content">
                    <h3>${h.name}</h3>
                    <p><b>${h.city}</b></p>
                    <p>₹${h.price}/month</p>
                    <button onclick="viewDetails(${h.id})">View Details</button>
                </div>
            </div>
        `;
    });
}

// ---- Search Hostel ----
function searchHostel() {
    let q = document.getElementById("search").value.toLowerCase();
    let result = hostels.filter(h => h.city.toLowerCase().includes(q));

    if(result.length === 0){
        alert("No hostels found!");
        return;
    }
    localStorage.setItem("results", JSON.stringify(result));
    window.location.href = "hostels.html";
}

// ---- Move to Details Page ----
function viewDetails(id){
    localStorage.setItem("singleHostel", JSON.stringify(hostels.find(h => h.id === id)));
    window.location.href = "hostel-details.html";
}

// ---- Load Details Page ----
function loadDetails(){
    let h = JSON.parse(localStorage.getItem("singleHostel"));
    document.getElementById("details-box").innerHTML = `
        <img src="${h.image}">
        <div class="info-box">
            <h2>${h.name}</h2>
            <p><b>City:</b> ${h.city}</p>
            <p><b>Price:</b> ₹${h.price}/month</p>
            <p><b>Facilities:</b> WiFi, Food, AC Rooms, Laundry</p>
        </div>
    `;
}