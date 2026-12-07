
// 1. MOBILE NAVIGATION MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");

        if (navLinks.classList.contains("show")) {
            menuToggle.setAttribute("aria-label", "Close navigation");
            menuToggle.textContent = "✕";
        } else {
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.textContent = "☰";
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});
        }
    });
}


// 2. SERVICE PRICE CALCULATOR

const serviceSelect = document.getElementById("serviceSelect");
const calculatePrice = document.getElementById("calculatePrice");
const priceResult = document.getElementById("priceResult");
const costResult=document.getElementById("estimatedCost")
id="estimatedCost"
if (serviceSelect && calculatePrice && priceResult) {

    calculatePrice.addEventListener("click", function () {

        const selectedPrice = serviceSelect.value;

        if (selectedPrice === "") {
            priceResult.textContent = "Please select a service first.";
        } else {
            const price = Number(selectedPrice);

            priceResult.textContent =
                "Estimated service cost: UGX " +
                price.toLocaleString("en-UG");
        }

    });
}


// 3. GALLERY CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

if (filterButtons.length > 0 && galleryItems.length > 0) {

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            galleryItems.forEach(function (item) {

                const itemCategory = item.getAttribute("data-category");

                if (
                    selectedCategory === "all" ||
                    selectedCategory === itemCategory
                ) {
                    item.classList.remove("hidden");
                } else {
                    item.classList.add("hidden");
                }

            });

        });

    });

}

// 4. SAVE CUSTOMER APPOINTMENTS

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const bookingDate = document.getElementById("bookingDate");

const APPOINTMENTS_KEY = "RomieAppointments";


// Read saved appointments from local storage.
function getAppointments() {
    return JSON.parse(localStorage.getItem(APPOINTMENTS_KEY)) || [];
}


// Save appointments to local storage.

function saveAppointments(appointments) {
    localStorage.setItem(
        APPOINTMENTS_KEY,
        JSON.stringify(appointments)
    );
}


// Prevent customers from selecting a date in the past.

if (bookingDate) {

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    bookingDate.min = `${year}-${month}-${day}`;
}


// Handle the customer booking form.

if (bookingForm && formMessage) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const customerName =
            document.getElementById("customerName").value.trim();

        const customerPhone =
            document.getElementById("customerPhone").value.trim();

        const bookingService =
            document.getElementById("bookingService").value;

        const selectedDate =
            document.getElementById("bookingDate").value;

        const customerMessage =
            document.getElementById("customerMessage").value.trim();


        // Check required details.

        if (
            customerName === "" ||
            customerPhone === "" ||
            bookingService === "" ||
            selectedDate === ""
        ) {
            formMessage.textContent =
                "Please complete all required fields.";
            return;
        }


        // Check the phone number.

        if (customerPhone.replace(/\D/g, "").length < 9) {
            formMessage.textContent =
                "0763353812";
            return;
        }


        // Check the appointment date.

        const chosenDate = new Date(selectedDate + "T00:00:00");
        const currentDate = new Date();

        currentDate.setHours(0, 0, 0, 0);

        if (chosenDate < currentDate) {
            formMessage.textContent =
                "Please choose today or a future date.";
            return;
        }

    });

        // Create a new appointment.

        const newAppointment = {
            id: Date.now().toString(),
            customerName: customerName,
            customerPhone: customerPhone,
            service: bookingService,
            date: selectedDate,
            message: customerMessage,
            status: "Pending"
        };


        // Save the appointment.

        const appointments = getAppointments();

        appointments.push(newAppointment);

        saveAppointments(appointments);


        // Prepare the WhatsApp message.

        const whatsappMessage =
            "Hello Romie Beauty Salon!\n\n" +
            "I would like to book an appointment.\n" +
            "Name: " + customerName + "\n" +
            "Phone: " + customerPhone + "\n" +
            "Service: " + bookingService + "\n" +
            "Date: " + selectedDate + "\n" +
            "Message: " + customerMessage;

//Replace this with the real whatsApp number.
        const salonWhatsAppNumber = "+256763353812";

        const whatsappLink =
            "https://wa.me/" +
            salonWhatsAppNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);


        formMessage.textContent =
            "Appointment saved! Continue to WhatsApp to send your request.";

        window.open(whatsappLink, "_blank");

        bookingForm.reset();

    });

}



// 5. OWNER DASHBOARD LOGIN

const ownerLoginForm =
    document.getElementById("ownerLoginForm");

const ownerLogin =
    document.getElementById("ownerLogin");

const ownerDashboard =
    document.getElementById("ownerDashboard");

const loginMessage =
    document.getElementById("loginMessage");

const logoutButton =
    document.getElementById("logoutButton");


// Demonstration password.
// Change this before testing.

const OWNER_PASSWORD = "romie123";


if (ownerLoginForm) {

    ownerLoginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const enteredPassword =
            document.getElementById("ownerPassword").value;

        if (enteredPassword === OWNER_PASSWORD) {

            sessionStorage.setItem("romieOwnerLoggedIn", "true");

            showOwnerDashboard();

        } else {

            loginMessage.textContent =
                "Incorrect password. Please try again.";

        }

    });

}


// Display the owner dashboard.

function showOwnerDashboard() {

    if (ownerLogin && ownerDashboard) {

        ownerLogin.hidden = true;
        ownerDashboard.hidden = false;

        displayAppointments();

    }

}


// Check whether the owner is already logged in.

if (
    ownerDashboard &&
    sessionStorage.getItem("romieOwnerLoggedIn") === "true"
) {
    showOwnerDashboard();
}


// Log out the owner.

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        sessionStorage.removeItem("romieOwnerLoggedIn");

        ownerDashboard.hidden = true;
        ownerLogin.hidden = false;

        document.getElementById("ownerPassword").value = "";

        loginMessage.textContent = "";

    });

}



// 6. DISPLAY APPOINTMENTS IN THE DASHBOARD

function displayAppointments() {

    const appointmentsList =
        document.getElementById("appointmentsList");

    const emptyMessage =
        document.getElementById("emptyMessage");

    const appointmentsTable =
        document.getElementById("appointmentsTable");

    const totalBookings =
        document.getElementById("totalBookings");

    const pendingBookings =
        document.getElementById("pendingBookings");

    const confirmedBookings =
        document.getElementById("confirmedBookings");


    if (!appointmentsList) {
        return;
    }


    const appointments = getAppointments();


    // Update appointment statistics.

    totalBookings.textContent = appointments.length;

    pendingBookings.textContent =
        appointments.filter(function(appointment) {
            return appointment.status === "Pending";
        }).length;

    confirmedBookings.textContent =
        appointments.filter(function(appointment) {
            return appointment.status === "Confirmed";
        }).length;


    // Clear previous table contents.

    appointmentsList.replaceChildren();


    // Show a message when there are no bookings.

    if (appointments.length === 0) {

        emptyMessage.hidden = false;
        appointmentsTable.hidden = true;

        return;

    }

    emptyMessage.hidden = true;
    appointmentsTable.hidden = false;


    // Display each appointment.

    appointments.forEach(function(appointment) {

        const row = document.createElement("tr");


        // Customer name.

        const nameCell = document.createElement("td");
        nameCell.textContent = appointment.customerName;


        // Customer phone.

        const phoneCell = document.createElement("td");
        phoneCell.textContent = appointment.customerPhone;


        // Requested service.

        const serviceCell = document.createElement("td");
        serviceCell.textContent = appointment.service;


        // Appointment date.

        const dateCell = document.createElement("td");
        dateCell.textContent = appointment.date;


        // Appointment status.

        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");

        ["Pending", "Confirmed", "Cancelled"].forEach(function(status) {

            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            statusSelect.appendChild(option);

        });

        statusSelect.value = appointment.status;


        statusSelect.addEventListener("change", function() {

            updateAppointmentStatus(
                appointment.id,
                statusSelect.value
            );

        });

        statusCell.appendChild(statusSelect);


        // Delete appointment button.

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-booking";

        deleteButton.addEventListener("click", function() {

            const confirmed = window.confirm(
                "Are you sure you want to delete this appointment?"
            );

            if (confirmed) {
                deleteAppointment(appointment.id);
            }

        });

        actionCell.appendChild(deleteButton);


        // Add cells to the row.

        row.appendChild(nameCell);
        row.appendChild(phoneCell);
        row.appendChild(serviceCell);
        row.appendChild(dateCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);


        appointmentsList.appendChild(row);

    });

}



// 7. UPDATE APPOINTMENT STATUS

function updateAppointmentStatus(id, newStatus) {

    const appointments = getAppointments();

    const updatedAppointments = appointments.map(function(appointment) {

        if (appointment.id === id) {

            appointment.status = newStatus;

        }

        return appointment;

    });

    saveAppointments(updatedAppointments);

    displayAppointments();

}

// 8. DELETE AN APPOINTMENT

function deleteAppointment(id) {

    const appointments = getAppointments();

    const updatedAppointments = appointments.filter(
        function(appointment) {
            return appointment.id !== id;
        }
    );

    saveAppointments(updatedAppointments);

    displayAppointments();

}