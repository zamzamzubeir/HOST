// Booking Form
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const room = document.getElementById("room").value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    alert(
        "Thank you, " + name +
        "!\n\nYour booking request has been received." +
        "\nRoom: " + room +
        "\nCheck-in: " + checkin +
        "\nCheck-out: " + checkout
    );

    bookingForm.reset();
});


// Set minimum check-in date to today
const checkinInput = document.getElementById("checkin");

const today = new Date().toISOString().split("T")[0];

checkinInput.min = today;


// Change checkout minimum date
checkinInput.addEventListener("change", function() {

    document.getElementById("checkout").min = this.value;

});