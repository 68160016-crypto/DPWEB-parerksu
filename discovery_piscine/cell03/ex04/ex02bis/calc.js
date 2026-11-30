$(document).ready(function () {
    setInterval(function () { alert('Please, use me...'); }, 30000);

    $('#calcForm').on('submit', function (e) {
        e.preventDefault();
        const leftVal = $('#left').val().trim();
        const rightVal = $('#right').val().trim();
        const op = $('#operator').val();

        if (!/^\d+$/.test(leftVal) || !/^\d+$/.test(rightVal)) {
            alert('Error :(');
            return;
        }

        const a = parseInt(leftVal, 10);
        const b = parseInt(rightVal, 10);

        if ((op === '/' || op === '%') && b === 0) {
            console.log("It's over 9000!");
            alert("It's over 9000!");
            return;
        }

        let result;
        if (op === '+') result = a + b;
        else if (op === '-') result = a - b;
        else if (op === '*') result = a * b;
        else if (op === '/') result = a / b;
        else if (op === '%') result = a % b;

        console.log(result);
        alert(result);
    });
});
