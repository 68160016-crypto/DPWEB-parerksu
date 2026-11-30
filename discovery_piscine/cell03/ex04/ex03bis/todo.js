$(document).ready(function () {
    function saveCookies() {
        const todos = [];
        $('#ft_list div').each(function () {
            todos.push($(this).text());
        });
        document.cookie = "todos=" + encodeURIComponent(JSON.stringify(todos)) + "; path=/; max-age=31536000";
    }

    function createTodoElement(text, save = true) {
        const $div = $('<div></div>').text(text).on('click', function () {
            if (confirm('Do you want to remove this TO DO?')) {
                $(this).remove();
                saveCookies();
            }
        });
        $('#ft_list').prepend($div);
        if (save) saveCookies();
    }

    $('#newBtn').on('click', function () {
        const text = prompt('Enter a new TO DO:');
        if (text && text.trim() !== '') createTodoElement(text.trim(), true);
    });

    const match = document.cookie.match(/(?:^|; )todos=([^;]*)/);
    if (match) {
        try {
            const todos = JSON.parse(decodeURIComponent(match[1]));
            for (let i = todos.length - 1; i >= 0; i--) createTodoElement(todos[i], false);
        } catch (e) {}
    }
});
