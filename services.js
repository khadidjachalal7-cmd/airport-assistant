
document.addEventListener("DOMContentLoaded", function () {

    const services = {
        shopping: {
            title: "Airport Shopping",
            subtitle: "Discover a world of shopping before your flight.",
            description: "Explore different shopping categories available in airport shops.",
            items: [
                {
                    name: "Perfumes",
                    description: "Discover fragrances for men and women.",
                    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Cosmetics & Beauty",
                    description: "Makeup, skincare and beauty products.",
                    image: "https://static.vecteezy.com/system/resources/thumbnails/066/552/714/small/different-cosmetic-products-arranged-creatively-on-a-surface-with-vibrant-colors-and-textures-to-highlight-beauty-and-makeup-versatility-photo.jpg"
                },
                {
                    name: "Fashion & Accessories",
                    description: "Clothing, handbags, watches and accessories.",
                    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Chocolates & Sweets",
                    description: "Chocolates, sweets and gift boxes.",
                    image: "https://img.magnific.com/premium-photo/colorful-delicious-spread-sweet-treats_76599-4647.jpg?semt=ais_hybrid&w=740&q=80"
                },
                {
                    name: "Souvenirs",
                    description: "Small gifts and travel souvenirs.",
                    image: "https://cdn.pixabay.com/photo/2015/11/06/09/39/souvenir-1025720_640.jpg"
                }
            ]
        },

        restaurants: {
            title: "Restaurants & Cafés",
            subtitle: "Enjoy delicious food during your airport experience.",
            description: "Take a break and discover different food and drink options.",
            items: [
                {
                    name: "Restaurants",
                    description: "Enjoy a complete meal before your flight.",
                    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Fast Food",
                    description: "Quick meals, sandwiches and burgers.",
                    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Coffee Shops",
                    description: "Coffee, tea and hot drinks.",
                    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Snacks & Desserts",
                    description: "Pastries, cakes and light snacks.",
                    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80"
                }
            ]
        },

        lounge: {
            title: "Airport Lounge",
            subtitle: "Relax and enjoy comfort before departure.",
            description: "Airport lounges offer a quieter place to wait for your flight. Access conditions may vary.",
            items: [
                {
                    name: "Comfortable Seating",
                    description: "Relax in comfortable seats and quiet spaces.",
                    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Food & Drinks",
                    description: "Enjoy refreshments and light meals.",
                    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Wi-Fi & Workspace",
                    description: "Stay connected and work while waiting.",
                    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"
                }
            ]
        },

        assistance: {
            title: "Passenger Assistance",
            subtitle: "Support and guidance throughout your airport journey.",
            description: "Discover services designed to help passengers during their airport experience.",
            items: [
                {
                    name: "Wheelchair Assistance",
                    description: "Mobility support for passengers who need assistance.",
                    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Family Assistance",
                    description: "Information and support for families travelling with children.",
                    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Information Desk",
                    description: "Get help with airport directions and general information.",
                    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=900&q=80"
                }
            ]
        },

        currency: {
            title: "Currency Exchange",
            subtitle: "Prepare your money for your international journey.",
            description: "Learn about currency exchange services and the currencies commonly used by travellers.",
            items: [
                {
                    name: "Currency Exchange Counter",
                    description: "Exchange services may be available at designated airport counters.",
                    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Foreign Banknotes",
                    description: "Common travel currencies include EUR, USD and GBP.",
                    image: "https://images.unsplash.com/photo-1554672408-730436b60dde?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Payment Information",
                    description: "Check accepted payment methods before travelling.",
                    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80"
                }
            ]
        },

        "other-services": {
            title: "Other Airport Services",
            subtitle: "Discover useful facilities for a comfortable journey.",
            description: "Find additional services that can make your airport experience easier.",
            items: [
                {
                    name: "Free Wi-Fi",
                    description: "Stay connected while waiting at the airport.",
                    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Luggage Trolleys",
                    description: "Move your bags more easily around the airport.",
                    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Baggage Wrapping",
                    description: "Protect your suitcase with a wrapping service where available.",
                    image: "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=900&q=80"
                },
                {
                    name: "Rest Areas",
                    description: "Find a place to sit and relax before boarding.",
                    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=80"
                }
            ]
        }
    };

    const detail = document.getElementById("service-detail");

    if (!detail) return;

    const serviceName = detail.dataset.service;
    const service = services[serviceName];

    if (!service) {
        detail.innerHTML = "<h2>Service not found</h2>";
        return;
    }

    detail.innerHTML = `
        <section class="aa-detail-heading">
            <span>AIRPORT FACILITIES</span>
            <h1>${service.title}</h1>
            <h2>${service.subtitle}</h2>
            <p>${service.description}</p>
        </section>

        <section class="aa-item-grid">
            ${service.items.map(item => `
                <article class="aa-item-card">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <div class="aa-card-content">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                    </div>
                </article>
            `).join("")}
        </section>

        <p class="aa-note">
            Note: Services and availability may vary depending on the airport.
            Images are illustrative.
        </p>

        <a href="services.html" class="aa-back-button">← Back to All Services</a>
    `;
});
