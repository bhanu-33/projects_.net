$(document).ready(function() {
    renderPatients();

    // Search Logic
    $('#patientSearch').on('keyup', function() {
        const val = $(this).val().toLowerCase();
        $("#patientTable tr").filter(function() {
            $(this).toggle($(this).text().toLowerCase().indexOf(val) > -1);
        });
    });

    $('#patientForm').submit(function(e) {
        e.preventDefault();
        const patients = getData('patients');
        const id = $('#pId').val() || "PAT-" + Date.now();
        
        const patientObj = {
            id: id,
            name: $('#pName').val(),
            age: $('#pAge').val(),
            phone: $('#pPhone').val(),
            email: $('#pEmail').val()
        };

        const idx = patients.findIndex(p => p.id === id);
        if(idx > -1) patients[idx] = patientObj;
        else patients.push(patientObj);

        saveData('patients', patients);
        location.reload();
    });
});

function renderPatients() {
    const list = getData('patients');
    const rows = list.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.age}</td>
            <td>${p.phone}</td>
            <td><button class="btn btn-sm btn-danger" onclick="deleteItem('patients','${p.id}')">Delete</button></td>
        </tr>`).join('');
    $('#patientTable').html(rows);
}

function deleteItem(key, id) {
    if(confirm("Are you sure?")) {
        let items = getData(key).filter(i => i.id !== id);
        saveData(key, items);
        location.reload();
    }
}