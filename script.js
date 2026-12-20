
document.addEventListener("DOMContentLoaded", function () {

    // FLIGHT DATA - DEMONSTRATION ONLY

    const flights = {
        Paris: [
            { number: "AH 1001", departure: "09:30", arrival: "12:00", price: "28,000 DZD" },
            { number: "AH 1003", departure: "14:15", arrival: "16:45", price: "32,000 DZD" },
            { number: "AH 1005", departure: "19:00", arrival: "21:30", price: "35,000 DZD" }
        ],

        Istanbul: [
            { number: "AH 3010", departure: "08:00", arrival: "12:30", price: "42,000 DZD" },
            { number: "AH 3012", departure: "15:30", arrival: "20:00", price: "46,000 DZD" }
        ],

        Rome: [
            { number: "AH 4010", departure: "10:00", arrival: "12:00", price: "30,000 DZD" },
            { number: "AH 4012", departure: "17:00", arrival: "19:00", price: "34,000 DZD" }
        ],

        Dubai: [
            { number: "AH 5010", departure: "09:00", arrival: "16:00", price: "65,000 DZD" },
            { number: "AH 5012", departure: "21:00", arrival: "04:00 (+1)", price: "72,000 DZD" }
        ],

        London: [
            { number: "AH 6010", departure: "08:30", arrival: "11:00", price: "38,000 DZD" },
            { number: "AH 6012", departure: "16:00", arrival: "18:30", price: "41,000 DZD" }
        ],

        Barcelona: [
            { number: "AH 7010", departure: "07:30", arrival: "09:30", price: "27,000 DZD" },
            { number: "AH 7012", departure: "13:00", arrival: "15:00", price: "31,000 DZD" }
        ]
    };


    // DISPLAY FLIGHTS

    const results = document.getElementById("flight-results");
    const title = document.getElementById("selected-destination");

    function showFlights(destination) {

        if (!results || !title) return;

        if (!flights[destination]) {
            title.textContent = "No destination selected";
            results.innerHTML = "";
            return;
        }

        title.textContent = "Available Flights to " + destination;
        results.innerHTML = "";

        flights[destination].forEach(function (flight) {

            const card = document.createElement("div");
            card.className = "flight-card";

            const info = document.createElement("div");
            const flightTitle = document.createElement("h3");
            flightTitle.textContent = flight.number;

            const route = document.createElement("p");
            route.textContent = "Flight to " + destination;

            info.appendChild(flightTitle);
            info.appendChild(route);

            const times = document.createElement("div");
            times.className = "flight-times";

            times.innerHTML = `
                <div>
                    <strong>${flight.departure}</strong>
                    <p>Departure</p>
                </div>
                <div>
                    <strong>${flight.arrival}</strong>
                    <p>Arrival</p>
                </div>
            `;

            const priceArea = document.createElement("div");

            const price = document.createElement("p");
            price.className = "flight-price";
            price.textContent = flight.price;

            const button = document.createElement("button");
            button.className = "select-flight";
            button.textContent = "Select Flight";

            button.addEventListener("click", function () {
                alert(
                    "You selected " + flight.number +
                    " to " + destination +
                    ". Booking is not available in this demo."
                );
            });

            priceArea.appendChild(price);
            priceArea.appendChild(button);

            card.appendChild(info);
            card.appendChild(times);
            card.appendChild(priceArea);

            results.appendChild(card);
        });
    }


    // READ DESTINATION FROM URL

    const params = new URLSearchParams(window.location.search);
    const selectedDestination = params.get("destination");

    const destinationSelect = document.getElementById("flight-destination");

    if (selectedDestination && flights[selectedDestination]) {

        showFlights(selectedDestination);

        if (destinationSelect) {
            destinationSelect.value = selectedDestination;
        }
    }


    // SEARCH FLIGHTS

    const searchButton = document.getElementById("search-flight");

    if (searchButton) {

        searchButton.addEventListener("click", function () {

            const destination = destinationSelect.value;

            if (!destination) {
                alert("Please select a destination.");
                return;
            }

            showFlights(destination);

        });
    }


    // BAGGAGE TRACKING

    const baggageForm = document.getElementById("baggage-form");

    if (baggageForm) {

        baggageForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const firstName = document.getElementById("first-name").value.trim();
            const lastName = document.getElementById("last-name").value.trim();
            const flightNumber = document.getElementById("baggage-flight").value.trim().toUpperCase();

            const result = document.getElementById("baggage-result");

            if (flightNumber !== "AH 1001") {
                result.innerHTML = `
                    <p>No demonstration record found.</p>
                    <p>Try flight number: <strong>AH 1001</strong></p>
                `;
                return;
            }

            result.innerHTML = `
                <h3>Baggage Information</h3>
                <p>Passenger: <strong>${firstName} ${lastName}</strong></p>
                <p>Flight: <strong>${flightNumber}</strong></p>
                <br>
                <ol>
                    <li>✓ Baggage checked in</li>
                    <li>✓ Security screening completed</li>
                    <li>✓ Loaded onto aircraft</li>
                    <li>✓ Arrived at destination</li>
                    <li>● Ready for collection</li>
                </ol>
                <br>
                <p><strong>Current status: Ready for collection.</strong></p>
            `;

        });
    }


    // CONTACT FORM

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("contact-name").value.trim();
            const feedback = document.getElementById("contact-feedback");

            feedback.textContent =
                "Thank you " + name + "! Your message has been received in this demo.";

            feedback.style.color = "green";

            contactForm.reset();

        });
    }

});
