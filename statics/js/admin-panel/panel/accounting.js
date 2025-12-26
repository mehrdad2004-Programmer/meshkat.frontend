document.addEventListener('DOMContentLoaded', function () {
    const accepted = document.querySelector("#accepted");
    const pending = document.querySelector("#pending");

    //get data to show in admin panel
    fetch("http://localhost:8000/api/v1/shopping/get?status=accepted", {
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            if (data.statuscode == 200) {
                console.log(data)
                let counter = 0;
                data.msg.forEach(item => {
                    const shopping_details = item.shopping_details;
                    const fname = item.user_shopping.fname;
                    const lname = item.user_shopping.lname;
                    const tr_code = item.tr_code;
                    let totalAmount = 0;
                    let title = '';
                    let thumbnail = '';
                    
                    // Calculate total amount for all products in this transaction
                    shopping_details.forEach(detail => {
                        const shopping_products = detail.shopping_products;
                        if (shopping_products) {
                            title = shopping_products.title;
                            thumbnail = shopping_products.thumbnail;
                            totalAmount += shopping_products.price * detail.weight;
                        }
                    });
                    
                    counter++;
                    accepted.innerHTML += `               
                    <tr>
                        <td>${counter}</td>
                        <td>
                            <img src="/uploads/${thumbnail}" width="50">
                        </td>
                        <td>${title}</td>
                        <td>${fname} ${lname}</td>
                        <td>${totalAmount}</td>
                        <td>
                            <a href='bill.html?tr_code=${tr_code}' class='btn btn-primary'>فاکتور</a>
                        </td>
                    </tr>`
                })
            }
        })

    //get data to show in admin panel
    fetch("http://localhost:8000/api/v1/shopping/get?status=pending", {
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            if (data.statuscode == 200) {
                console.log(data)
                let counter = 0;
                data.msg.forEach(item => {
                    const fname = item.user_shopping.fname;
                    const lname = item.user_shopping.lname;
                    const tr_code = item.tr_code;
                    const shopping_details = item.shopping_details;
                    let totalAmount = 0;
                    let title = '';
                    let thumbnail = '';
                    
                    shopping_details.forEach(item2 => {
                        if (item2.shopping_products) {
                            title = item2.shopping_products.title;
                            thumbnail = item2.shopping_products.thumbnail;
                            totalAmount += item2.shopping_products.price;
                        }
                    });
                    
                    counter++;
                    pending.innerHTML += `                
                    <tr>
                        <td>${counter}</td>
                        <td>
                            <img src="/uploads/${thumbnail}" width="50">
                        </td>
                        <td>${title}</td>
                        <td>${fname} ${lname}</td>
                        <td>${totalAmount}</td>
                        <td>
                            <a href='#' class='btn btn-success accept' tr_code='${tr_code}'>تایید</a>
                            <a href='#' class='btn btn-danger cancel' tr_code='${tr_code}'>لغو</a>
                            <a href='bill.html?tr_code=${tr_code}' class='btn btn-primary'>فاکتور</a>
                        </td>
                    </tr>`
                })

                document.querySelectorAll(".accept").forEach(item => {
                    item.addEventListener('click', function (e) {
                        if (confirm("آیا اطمینان دارید؟")) {
                            fetch("http://localhost:8000/api/v1/shopping/update?status=accepted&tr_code=" + e.target.getAttribute('tr_code'), {
                                headers: {
                                    "Content-Type": "application/json",
                                    "Accept": "application/json"
                                },
                                method: "PATCH"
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

                document.querySelectorAll(".cancel").forEach(item => {
                    item.addEventListener('click', function (e) {
                        if (confirm("آیا اطمینان دارید؟")) {
                            fetch("http://localhost:8000/api/v1/shopping/delete?tr_code=" + e.target.getAttribute('tr_code'), {
                                headers: {
                                    "Content-Type": "application/json",
                                    "Accept": "application/json"
                                },
                                method: "DELETE"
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
            }
        })
})