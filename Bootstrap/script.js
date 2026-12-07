
const forms = document.querySelectorAll('.needs-validation');

forms.forEach(function(form) {

    form.addEventListener('submit', function(event) {

        if (!form.checkValidity()) {
            event.preventDefault();
        }

        form.classList.add('was-validated');

    });

});



const modal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById('detailsModal')
);

document.getElementById('openModal').addEventListener('click', function () {
    modal.show();
});


const modalElement = document.getElementById('notificationModal');

modalElement.addEventListener('shown.bs.modal', function () {

    document.getElementById('message').innerText =
        'Modal opened successfully!';

});

const toastElement = document.getElementById('saveToast');

const toast = bootstrap.Toast.getOrCreateInstance(toastElement);

document.getElementById('saveButton').addEventListener('click', function () {
    toast.show();
});

const popoverElements = document.querySelectorAll(
    '[data-bs-toggle="popover"]'
);

popoverElements.forEach(function (element) {
    new bootstrap.Popover(element);
});
const tooltipElements = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]'
);

tooltipElements.forEach(function (element) {
    new bootstrap.Tooltip(element);
});