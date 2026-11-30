const ftList = document.getElementById('ft_list');
const newBtn = document.getElementById('newBtn');

function saveCookies() {
    const todos = [];
    for (let i = 0; i < ftList.children.length; i++) {
        todos.push(ftList.children[i].textContent);
    }
    document.cookie = "todos=" + encodeURIComponent(JSON.stringify(todos)) + "; path=/; max-age=31536000";
}

function createTodoElement(text, save = true) {
    const div = document.createElement('div');
    div.textContent = text;
    div.addEventListener('click', function () {
        if (confirm('Do you want to remove this TO DO?')) {
            div.remove();
            saveCookies();
        }
    });
    ftList.prepend(div);
    if (save) saveCookies();
}

newBtn.addEventListener('click', function () {
    const text = prompt('Enter a new TO DO:');
    if (text && text.trim() !== '') createTodoElement(text.trim(), true);
});

window.onload = function () {
    const match = document.cookie.match(/(?:^|; )todos=([^;]*)/);
    if (match) {
        try {
            const todos = JSON.parse(decodeURIComponent(match[1]));
            for (let i = todos.length - 1; i >= 0; i--) createTodoElement(todos[i], false);
        } catch (e) {}
    }
};
