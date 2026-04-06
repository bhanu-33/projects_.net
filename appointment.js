$(document).ready(function() {
    const patients = getData('patients');
    const doctors = getData('doctors');
    
    patients.forEach(p => $('#appPat').append(`<option value="${p.name}">${p.name}</option>`));
    doctors.forEach(d => $('#appDoc').append(`<option value="${d.id}">${d.name}</option>`));
    populateSelect('appSlot', TIME_SLOTS);

    $('#appointmentForm').submit(function(e) {
        e.preventDefault();
        const apps = getData('appointments');
        const dId = $('#appDoc').val();
        const date = $('#appDate').val();
        const slot = $('#appSlot').val();

        // 🛑 Duplicate Check
        if (apps.find(a => a.dId === dId && a.date === date && a.slot === slot)) {
            alert("This doctor is already booked for this slot!");
            return;
        }

        apps.push({
            id: "APP-"+Date.now(),
            pName: $('#appPat').val(),
            dName: $("#appDoc option:selected").text(),
            dId, date, slot, status: "Booked"
        });
        saveData('appointments', apps);
        location.reload();
    });
});