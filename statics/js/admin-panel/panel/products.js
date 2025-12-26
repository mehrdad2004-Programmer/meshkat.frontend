document.addEventListener('DOMContentLoaded', function () {
    const table = document.querySelector("#table");

    fetch("http://localhost:8000/api/v1/products/get?panel=true", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            if (data.statuscode == 200) {
                let counter = 0;
                data.msg.data.forEach(item => {
                    counter += 1;
                    table.innerHTML += `
                <tr>
                    <td>${counter}</td>
                    <td>
                        <img src="">
                    </td>
                    <td>${item.title}</td>
                    <td>${item.price}</td>
                    <td>
                        <a href="add_product.html?type=update&tr_code=${item.tr_code}" class="btn btn-primary">ویرایش</a>
                        <a href="#" class="btn btn-danger delete" tr_code="${item.tr_code}">حذف</a>
                    </td>

                </tr>
            `
                    const deletebtn = document.querySelectorAll(".delete");

                    deletebtn.forEach(item => {
                        item.addEventListener('click', function(e){
                            if(confirm("آیا اطمینان دارید؟")){
                                fetch("http://localhost:8000/api/v1/products/delete?tr_code=" + e.target.getAttribute("tr_code"), {
                                    method : "DELETE",
                                    headers : {
                                        "Content-Type" : "application/json",
                                        "Accept" : "application/json"
                                    }
                                })
                                .then(response => response.json())
                                .then(data => {
                                    if(data.statuscode == 200){
                                        alert("با موفقیت حذف شد");
                                        window.location.reload();
                                        return;
                                    }
                                    alert("خطا در حذف  - " + data.statuscode)
                                })

                            }
                        })
                    })
                })

            } else {
                alert("خطا در دریافت اطلاعات - " + data.statuscode)
            }
        })
})