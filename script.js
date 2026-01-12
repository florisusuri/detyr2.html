function deleteRow(button) {
    const row = button.closest("tr");
    row.remove();
}

function addDentist() {
    const table = document.getElementById("dentistTable");

    const row = document.createElement("tr");
    row.innerHTML = `
        <td><div class="avatar">N</div></td>
        <td>New Dentist</td>
        <td><span class="tag">General Dentist</span></td>
        <td>5 years</td>
        <td>
            <button class="icon-btn">✏️</button>
            <button class="icon-btn" onclick="deleteRow(this)">🗑️</button>
        </td>
    `;
    table.appendChild(row);
}
