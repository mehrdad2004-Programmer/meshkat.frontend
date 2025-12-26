document.addEventListener("DOMContentLoaded", function () {
    const products = document.querySelector("#products");
    const trend = document.querySelector("#trend");

    fetch("http://localhost:8000/api/v1/products/get", {
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            if (data.statuscode == 200) {
                data.msg.forEach(item => {
                    products.innerHTML += `
                        <div class="card">
                            <div class="card-image">
                                <img src="statics/images/product/cake.jpg">
                            </div>
                            <div class="card-title">
                                <span>
                                   ${item.title}
                                </span>
                            </div>
                            <div class="card-price">
                                <span>
                                    ${item.price}
                                </span>

                                <spna>ریال</spna>
                            </div>
                            <div class="bag-bar">
                                <a href="#" class="bag-button">افزودن به سبد خرید</a>
                            </div>
                        </div>
                    `
                })

            }
        })



    fetch("http://localhost:8000/api/v1/products/get?trend=1", {
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            if (data.statuscode == 200) {
                data.msg.forEach(item => {
                    trend.innerHTML += `
                        <div class="card">
                            <div class="card-image">
                                <img src="statics/images/product/cake.jpg">
                            </div>
                            <div class="card-title">
                                <span>
                                   ${item.title}
                                </span>
                            </div>
                            <div class="card-price">
                                <span>
                                    ${item.price}
                                </span>

                                <spna>ریال</spna>
                            </div>
                            <div class="bag-bar">
                                <a href="#" class="bag-button">افزودن به سبد خرید</a>
                            </div>
                        </div>
                    `
                })

            }
        })
})