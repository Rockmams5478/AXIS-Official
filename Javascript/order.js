document.getElementById("orderForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const formData = new FormData(this);
    const customer = Object.fromEntries(formData);

    const itemsList = cart.map(item => `${item.product} - R${item.price}`).join("\n");

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const shipping = 200;
    const total = subtotal + shipping;
    const orderId = "#AXIS ORD-" + Math.floor(Math.random() * 1000) + "-" + Date.now();

    emailjs.send("service_w6th7gp", "template_mmiz3zg", {
        customer_name: customer.name,
        cunstomer_email: customer.email,
        phone: customer.phone,
        zipcode: customer.zipcode,
        town: customer.town,
        addres: customer.addres,
        order_items: itemsList,
        total_price: total,
        order_id: orderId
    })

    .then(function() {
        return emailjs.send("service_w6th7gp", "template_apm9dqp", {
            customer_name: customer.name,
            customer_email: customer.email,
            zipcode: customer.zipcode,
            town: customer.town,
            addres: customer.addres,
            order_items: itemsList,
            total_price: total
        });
    })

    .then(function() {
    try {
        alert("Order sent successfully!");

        cart = [];
        localStorage.removeItem("cart");

        if (typeof updateCartCounter === "function") {
            updateCartCounter();
        }

        if (typeof displayCart === "function") {
            displayCart();
        }

        let form = document.getElementById("orderForm");
        if (form) {
            form.reset();
        }

        setTimeout(function() {
            location.reload(); 
        }, 2000);

    } catch (err) {
        console.error("Error inside then:", err);
    }
})
.catch(function(error) {
    console.error('Failed ...', error);
    alert("Failed to send order. Please Try again");
});

});

console.log("Email sender working");