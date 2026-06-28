// اقسم بالله مدرسه


// function
function generator(msg) {
    let div = document.createElement("div");
    div.className = "alert alert-danger mb-2";
    div.innerText = msg;
    return div;
}


// defining and adding event on clicking
let btn = document.getElementById("but")
btn.addEventListener("click", function (ev) {

    let u = document.getElementById("username");
    let p = document.getElementById("pass");


    // لازم تعرف دي امال هيحط ال errors فين
    let errors_container = document.getElementById("errors");


    // defining text and trimming
    let U_text = u.value.trim();
    let P_text = p.value.trim();

    // array
    let error_list = []


    // تخليها فاضيه
    errors_container.innerHTML = "";


    if (U_text.length <= 0) {
        error_list.push("Username is Required!")
    } else if (U_text.length < 6) {
        error_list.push("Username must be more than 6 characters")
    } else if (U_text.length > 50) {
        error_list.push("Username Username must be less than 50 characters")
    }

    if (P_text.length <= 0) {
        error_list.push("Password is Required!")
    } else if (P_text.length < 6) {
        error_list.push("Password must be more than 6 characters")
    } else if (P_text.length > 50) {
        error_list.push("Password Username must be less than 50 characters")
    }
    // generation of function
    error_list.forEach(function (err) {
        let errorDiv = generator(err);
        errors_container.appendChild(errorDiv);
    })
//     validation on having errors only
    if (error_list.length > 0) {
        ev.preventDefault()
    }

});






