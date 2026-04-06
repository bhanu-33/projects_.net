// Shared Constants & Reusable Logic
const SPECIALIZATIONS = ["Cardiology", "Neurology", "Pediatrics", "General Medicine", "Orthopedics"];
const TIME_SLOTS = ["09:00 AM - 10:00 AM", "11:00 AM - 12:00 PM", "02:00 PM - 03:00 PM", "04:00 PM - 05:00 PM"];

function populateSelect(id, list) {
    const dropdown = $(`#${id}`);
    dropdown.empty().append('<option value="">-- Select Option --</option>');
    list.forEach(item => dropdown.append(`<option value="${item}">${item}</option>`));
}
