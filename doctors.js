// Data to fill the dropdowns
const specializations = ["Cardiology", "Dermatology", "Neurology", "Pediatrics", "General Medicine"];
const slots = ["09:00 AM - 12:00 PM", "02:00 PM - 05:00 PM", "06:00 PM - 09:00 PM"];

// This function runs as soon as the page is ready
document.addEventListener('DOMContentLoaded', () => {
    const specDropdown = document.getElementById('docSpec');
    const slotDropdown = document.getElementById('docSlot');

    // 1. Fill Specializations
    let specOptions = '<option value="" selected disabled>Choose Specialization...</option>';
    specializations.forEach(spec => {
        specOptions += `<option value="${spec}">${spec}</option>`;
    });
    specDropdown.innerHTML = specOptions;

    // 2. Fill Slots
    let slotOptions = '<option value="" selected disabled>Choose Slot...</option>';
    slots.forEach(slot => {
        slotOptions += `<option value="${slot}">${slot}</option>`;
    });
    slotDropdown.innerHTML = slotOptions;
});

// 3. Handle the form submission
document.getElementById('doctorForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('dName').value;
    const spec = document.getElementById('docSpec').value;
    const slot = document.getElementById('docSlot').value;
    const id = "DOC" + Math.floor(Math.random() * 1000);

    const tableBody = document.getElementById('doctorTable');
    
    // Append the new doctor to the table
    const row = `
        <tr>
            <td>${id}</td>
            <td>${name}</td>
            <td>${spec}</td>
            <td>${slot}</td>
        </tr>
    `;
    
    tableBody.innerHTML += row;

    // Reset the form fields
    this.reset();
});