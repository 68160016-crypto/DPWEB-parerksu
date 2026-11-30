setInterval(function () { alert('Please, use me...'); }, 30000);

document.getElementById('calcForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const leftVal = document.getElementById('left').value.trim();
    const rightVal = document.getElementById('right').value.trim();
    const op = document.getElementById('operator').value;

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
