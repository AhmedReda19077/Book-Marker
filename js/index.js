var siteName = document.getElementById("siteName");
var siteUrl = document.getElementById("siteUrl");

var container = [];

if (localStorage.getItem("sites") !== null) {
    container = JSON.parse(localStorage.getItem("sites"))
    display()
}

function save() {
    if (siteName.value.trim() === "") {
        Swal.fire({
            icon: "warning",
            title: "Oops...",
            text: "Site Name is required"
        });
        return;
    }

    if (siteUrl.value.trim() === "") {
        Swal.fire({
            icon: "warning",
            title: "Oops...",
            text: "Site URL is required"
        });
        return;
    }

    if (!validation(siteName)) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Use 3–30 characters (letters, numbers, spaces only)"
        });
        return;
    }

    if (!validation(siteUrl)) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Invalid URL — use a valid format like: example.com or https://example.com"
        });
        return;
    }

    var nameExists = container.some(site => site.siteName.toLowerCase() === siteName.value.trim().toLowerCase());
    var urlExists = container.some(site => site.siteUrl.toLowerCase() === siteUrl.value.trim().toLowerCase());

    if (nameExists || urlExists) {
        Swal.fire({
            icon: "error",
            title: "Duplicate Entry",
            text: "This site name or URL already exists!"
        });
        return;
    }

    var site = {
        siteName: siteName.value,
        siteUrl: siteUrl.value
    }
    container.push(site);
    localStorage.setItem("sites", JSON.stringify(container));
    display();
    clear();
    Swal.fire({
        title: "Saved successfully",
        icon: "success",
        draggable: true
    });
}



function display() {
    var cartona = ``;
    for (var i = 0; i < container.length; i++) {
        cartona += `
        <tr  class = "table-dark">
            <td class="text-secondary">${i + 1}</td>
            <td class="site-name-color">${container[i].siteName}</td>
            <td><a href="${container[i].siteUrl}" class="btn btn-primary" target="_blank">Visit</a></td>
            <td><button onclick = "deleteSite(${i})" class="btn btn-danger">Delete</button></td>    
        </tr>
        `
    }
    document.getElementById("bookMarkTable").innerHTML = cartona;
}

function clear() {
    siteName.value = "";
    siteUrl.value = "";
    siteName.classList.remove("is-valid")
    siteUrl.classList.remove("is-valid")
}

function deleteSite(chosen) {
    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success mx-3",
            cancelButton: "btn btn-danger"
        },
        buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            swalWithBootstrapButtons.fire({
                title: "Deleted!",
                text: "Done.",
                icon: "success"
            });
            container.splice(chosen, 1);
            localStorage.setItem("sites", JSON.stringify(container))
            display()
        } else if (
            /* Read more about handling dismissals below */
            result.dismiss === Swal.DismissReason.cancel
        ) {
            swalWithBootstrapButtons.fire({
                title: "Cancelled",
                text: "Your site has not been deleted :)",
                icon: "error"
            });
        }
    });
}

function validation(ele) {
    var regex = {
        siteName: /^[A-Za-z0-9\u0600-\u06FF\u0750-\u077F ._-]{3,30}$/,
        siteUrl: /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/
    }
    if (regex[ele.id].test(ele.value)) {
        ele.classList.add("is-valid");
        ele.classList.remove("is-invalid");
        return true
    }
    else {
        ele.classList.add("is-invalid");
        ele.classList.remove("is-valid");
        return false;
    }
}