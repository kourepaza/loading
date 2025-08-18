export function deletbtn () {
            const taskId = newRow.dataset.id;
            newRow.remove();

            if (taskId) {
                let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
                tasks = tasks.filter(t => t.id !== taskId);
                localStorage.setItem("tasks", JSON.stringify(tasks));
            }
        }