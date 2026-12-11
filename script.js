const products = [
    {name: "Monthly Lawn Subsciption (Small Yard"}
    { name: "Mow, Edge and Cleanup (small/medium)", description: "A la Carte service for a standard yard.", Price: "$45 "},
    { name: "Mow, Edge and Cleanup (Large)", description: " A la Carte service for larger yards, priced by size.", price: "$65+"},
    {name: "Flower Bed Refresh", description: "Fresh Beds, with mulch included.", price: "From $175+"},
    ];

    const grid = document.getElementById("product-grid"):

    products.forEach(function (product){
        const card = document.createElement("article");
        card.className = "bg-white rounded-lg shadow p-5";

        const title = document.createElement("h3");
        title.className - "font-semibold text-lg";
        title.textContent = product.name;

        const desc = document.createElement("p");
        desc.className = "text-sm mt-2";
        desc.textContent = product.description;

        const price = document.createElement("p");
        price.className = "mt-3 font-bold text-green-800 blur-sm";

        card.append(title, desc, price);
        grid.appendChild(card);


    }

    );
