document.addEventListener("DOMContentLoaded", function () {
    const query = new URLSearchParams(window.location.search);

    fetch("http://localhost:8000/api/v1/shopping/get?tr_code=" + query.get("tr_code"), {
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            if (data.statuscode == 200) {
                console.log(data.msg)
                let counter = 0;
                let total = 0;
                const details = document.querySelector("#details");
                const total_box = document.querySelector("#total");
                const bill_head = document.querySelector("#bill_head");

                data.msg[0].shopping_details.forEach(item => {
                    counter++;
                    total += (item.shopping_products.price * item.weight)

                    details.innerHTML += `
                        <div class="container d-flex text-center flex-row-reverse">
                            <div class="container border border-1 border-dark p-1">
                                <span>${counter}</span>
                            </div>
                            <div class="container border border-1 border-dark p-1">
                                <span>${item.shopping_products.title}</span>
                            </div>
                            <div class="container border border-1 border-dark p-1">
                                <span>${item.weight}</span>
                            </div>
                            <div class="container border border-1 border-dark p-1">
                                <span>${item.shopping_products.price * item.weight}</span>
                            </div>
                        </div>
                    `
                })

                bill_head.innerHTML = `
                        <div class="container d-flex justify-content-center flex-column border border-1 border-dark">
                            <div class="container">
                                <span>نام و نام خانوادگی : </span>
                                <span>${data.msg[0].user_shopping.fname} ${data.msg[0].user_shopping.lname}</span>
                            </div>
                            <div class="container">
                                <span>شماره تماس : </span>
                                <span>${data.msg[0].user_shopping.username}</span>
                            </div>
                        </div>

                        <div class="container d-flex justify-content-center flex-column border border-1 border-dark">
                            <div class="container">
                                <img>
                            </div>
                            <div class="container text-center">
                                <span>شیرینی فروشی مشکات</span>
                            </div>
                        </div>

                        <div class="container  d-flex justify-content-center flex-column border border-1 border-dark">
                            <div class="container">
                                <span>تاریخ : </span>
                                <span>1404/05/05</span>
                            </div>
                            <div class="container">
                                <span>شماره : </span>
                                <span>${data.msg[0].tr_code}</span>
                            </div>
                        </div>
                    `

                total_box.textContent = total;
            }
        })
})