// Form Submission

const form = document.getElementById('cardinput-form');
const formSection = document.getElementById('card-Comp');
const confirmationMessage = document.getElementById('confirmationMessage');
const continueBtn = document.getElementById('continueBtn');

// Card preview elements
const previewName = document.getElementById('preview-name');
const previewNumber = document.getElementById('preview-number');
const previewMonth = document.getElementById('preview-month');
const previewYear = document.getElementById('preview-year');
const previewCvc = document.getElementById('preview-cvc');

// Real-time input updates
document.getElementById("cardName").addEventListener("input", function (e) {
    previewName.textContent = e.target.value || "Jane Appleseed";
});

document.getElementById("cardNumber").addEventListener("input", function (e) {
    let input = e.target.value.replace(/\D/g, '').substring(0, 16);
    input = input.replace(/(.{4})/g, '$1 ').trim();
    e.target.value = input;
    previewNumber.textContent = input || "0000 0000 0000 0000";
});

document.getElementById("expMonth").addEventListener("input", function (e) {
    previewMonth.textContent = e.target.value || "00";
});

document.getElementById("expYear").addEventListener("input", function (e) {
    previewYear.textContent = e.target.value || "00";
});

document.getElementById("cvc").addEventListener("input", function (e) {
    previewCvc.textContent = e.target.value || "000";
});

form.addEventListener('submit', function (e) {

  e.preventDefault(); // prevent actual form submission

  // Optional: Add form validation here

    // Get values
    const name = document.getElementById("cardName").value.trim();
    const number = document.getElementById("cardNumber").value.replace(/\s+/g, '');
    const month = document.getElementById("expMonth").value.trim();
    const year = document.getElementById("expYear").value.trim();
    const cvc = document.getElementById("cvc").value.trim();

    // Reset errors
    clearErrors();
    let isValid = true;

    // Validate name
    if (name.length < 3) {
        setError("nameError", "Name must be at least 3 characters");
        isValid = false;
    }

    // Validate card number
    const numberRegex = /^\d{16}$/;
    if (!numberRegex.test(number)) {
        setError("numberError", "Card number must be 16 digits");
        isValid = false;
    }

    // Validate month
    const m = parseInt(month);
    if (isNaN(m) || m < 1 || m > 12) {
        setError("monthError", "Select month");
        isValid = false;
    }

    // Validate year
    const y = parseInt(year, 10);
    const currentYear = new Date().getFullYear();
    if (isNaN(y) || y < currentYear || y > currentYear + 10) {
        setError("yearError", "Select year");
        isValid = false;
    }


    // Validate CVC
    if (!/^\d{3,4}$/.test(cvc)) {
        setError("cvcError", "CVC must be 3 digits");
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();

        // Hide the form section
        formSection.style.display = 'none';

        // Show confirmation message
        confirmationMessage.style.display = 'flex';
    }
    


    }
);


function setError(id, message) {
    document.getElementById(id).textContent = message;
  }
  
function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
    // const errorFields = document.querySelectorAll(".error");
    //errorFields.forEach((field) => (field.textContent = ""));
}


// Auto-format card number input

document.getElementById("cardNumber").addEventListener("input", function (e) {
    let input = e.target.value.replace(/\D/g, '').substring(0, 16);
    input = input.replace(/(.{4})/g, '$1 ').trim();
    e.target.value = input;
  });

// Confirmation message click event  

continueBtn.addEventListener('click', function () {
    confirmationMessage.style.display = 'none';
    formSection.style.display = 'flex';

    // Reset preview to defaults
    previewName.textContent = "Jane Appleseed";
    previewNumber.textContent = "0000 0000 0000 0000";
    previewMonth.textContent = "00";
    previewYear.textContent = "00";
    previewCvc.textContent = "000";


  });


// Optional: Reset function to return to form
function resetForm() {
  form.reset();
  formSection.style.display = 'block';
  confirmationMessage.style.display = 'none';
}