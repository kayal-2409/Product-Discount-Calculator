function calculateDiscount() {

    let product = document.getElementById("product").value;
    let price = Number(document.getElementById("price").value);
    let discount = Number(document.getElementById("discount").value);

    if (product.trim() === "" || 
        document.getElementById("price").value === "" ||
        document.getElementById("discount").value === "") {
        alert("Please fill all the fields!");
        return;
    }

    if (!Number.isFinite(price) || price <= 0 ||
        !Number.isFinite(discount) ||
        discount < 0 || discount > 100) {
        alert("Enter a valid price and discount (0-100%)!");
        return;
    }

    let discountAmount = (price * discount) / 100;
    let finalPrice = price - discountAmount;

    document.getElementById("result").innerHTML =
        "Product: " + product + "<br>" +
        "Original Price: ₹" + price.toFixed(2) + "<br>" +
        "Discount: " + discount + "%<br>" +
        "Discount Amount: ₹" + discountAmount.toFixed(2) + "<br>" +
        "Final Price: ₹" + finalPrice.toFixed(2);
}
