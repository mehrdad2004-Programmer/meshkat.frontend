document.addEventListener("DOMContentLoaded", function () {
    const basket_container = document.querySelector("#basket-container");
    const order_btn = document.querySelector("#order-btn");

    fetch("http://localhost:8000/api/v1/basket/get?status=pending&username=09190505223", {
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            console.log(data.msg[0].products_basket)
            if (data.statuscode == 200) {
                let counter = 0;
                let total = 0;
                const total_box = document.querySelector("#total_box");

                data.msg.forEach(item => {
                    console.log(item)
                    counter++;
                    total += item.products_basket.price * item.weight
                    basket_container.innerHTML += `
                        <tr>
                            <th scope="row">${counter}</th>
                            <td>
                                <img src="">
                            </td>
                            <td>${item.products_basket.title}</td>
                            <td>${item.weight}</td>
                            <td>${item.products_basket.price}</td>
                            <td>
                                <button class="btn btn-danger text-light delete" id='${item.id}'>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="24" height="24">
                                        <path fill="#f5f5f5" stroke="#cccccc" stroke-width="10"
                                            d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z" />
                                    </svg>
                                </button>
                            </td>
                        </tr>
                    `
                })

                console.log("total is : ", total)

                document.querySelectorAll(".delete").forEach(item => {
                    item.addEventListener('click', function (e) {
                        if (confirm("آیا اطمینان دارید؟")) {
                            fetch("http://localhost:8000/api/v1/basket/delete?id=" + e.target.getAttribute("id"), {
                                headers: {
                                    "Content-Type": "application/json",
                                    "Accept": "application/json"
                                },
                                method : "DELETE"

                            })

                                .then(response => response.json())
                                .then(data => {
                                    if (data.statuscode == 200) {
                                        alert("عملیات موفق")
                                        window.location.reload();
                                        return;
                                    }
                                    alert("خطا در عملیات - " + data.statuscode);

                                })
                        }
                    })
                })

                total_box.textContent = total;
            }
        })

        order_btn.addEventListener('click', function(e){
            if(confirm("آیا اطمینان دارید؟")){
                fetch("http://localhost:8000/api/v1/shopping/insert?username=09190505223", {
                    method : "POST",
                    headers : {
                        "Content-Type" : "application/json",
                        "Accept" : "application/json"
                    }
                })
                .then(response => response.json())
                .then(data => {
                    if(data.statuscode == 201){
                        alert("سفارش جهت بررسی فروشگاه ارسال شد")
                        window.location.reload();
                        return;
                    }
                    alert("خطا در ثبت - " + data.statuscode)
                })
            }
        })
})