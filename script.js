let tasks = [];

function addTask() {

    const task = document.getElementById('taskInput').value;

    const status =
        document.getElementById('statusInput').value;

    const deadline =
        document.getElementById('deadlineInput').value;

    if (task === '') {
        alert('Masukkan tugas terlebih dahulu');
        return;
    }

    tasks.push({
        task,
        status,
        deadline
    });

    renderTasks();

    document.getElementById('taskInput').value = '';
}

function renderTasks() {

    const taskList =
        document.getElementById('taskList');

    taskList.innerHTML = '';

    tasks.forEach((item, index) => {

        taskList.innerHTML += `
            <tr>
                <td>${item.task}</td>
                <td>${item.status}</td>
                <td>${item.deadline}</td>
                <td>
                    <button
                    class="delete-btn"
                    onclick="deleteTask(${index})">
                    Hapus
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}
