document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const submit = document.querySelector("#submit");


    const params = new URLSearchParams(window.location.search);

    if (params.get("type") === "update") {
        fetch(
            "http://localhost:8000/api/v1/products/get?tr_code=" + params.get("tr_code"),
            {
                method: "GET",
                headers: {
                    "Accept": "application/json",
                },
            }
        )
            .then(res => res.json())
            .then(data => {
                if (data.statuscode !== 200) {
                    alert("خطا در دریافت اطلاعات");
                    return;
                }

                const product = data.msg;

                document.querySelector("#title").value = product.title;
                document.querySelector("#mixture").value = product.mixture;
                document.querySelector("#price").value = product.price;

                const categorySelect = document.querySelector("#categoury");

                // ✅ THIS is what actually selects the option
                categorySelect.value = product.categoury;

                // Optional safety check
                if (categorySelect.value !== String(product.category_id)) {
                    console.warn("Category value not found in select options");
                }
            })
            .catch(err => {
                console.error(err);
                alert("خطای ارتباط با سرور");
            });
    }


    submit.addEventListener("click", async (e) => {
        e.preventDefault();

        // 1️⃣ Build FormData directly from the form
        const formData = new FormData(form);

        try {


            if (params.get("type") == "insert") {
                // 3️⃣ Send multipart/form-data (NO headers!)
                const response = await fetch(
                    "http://localhost:8000/api/v1/products/insert",
                    {
                        method: "POST",
                        body: formData,
                    }
                );

                // 4️⃣ Parse response
                const data = await response.json();

                // 5️⃣ Handle result
                if (data.statuscode === 201) {
                    alert("با موفقیت اضافه شد");
                    window.location.href = "/admin-panel/panel/products.html"
                } else {
                    alert("خطا در افزودن محصول - " + data.msg);
                }
            } else if (params.get("type") == "update") {
                formData.append("tr_code", params.get('tr_code'))
                // 3️⃣ Send multipart/form-data (NO headers!)
                const response = await fetch(
                    "http://localhost:8000/api/v1/products/update",
                    {
                        method: "POST",
                        body: formData,
                    }
                );

                // 4️⃣ Parse response
                const data = await response.json();

                // 5️⃣ Handle result
                if (data.statuscode === 200) {
                    alert("با موفقیت ویرایش شد");
                    window.location.href = "/admin-panel/panel/products.html"
                } else {
                    alert("خطا در ویرایش محصول - " + data.msg);
                }
            }

        } catch (error) {
            console.error(error);
            alert("خطای ارتباط با سرور");
        }
    });
});
