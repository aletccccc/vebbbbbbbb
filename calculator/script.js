const screen = document.querySelector('.screen');
const buttons = document.querySelector('.buttons');

// Обработка нажатий на кнопки
function clickHandler(event) {
    const button = event.target;

    if (button.tagName !== 'BUTTON') return;

    const value = button.textContent;
    const current = screen.textContent;

    if (button.classList.contains('clear')) {
        screen.textContent = '0';
    }
    else if (button.classList.contains('delete')) {
        screen.textContent = current.length > 1
            ? current.slice(0, -1)
            : '0';
    }
    else if (button.classList.contains('result')) {
        try {
            const result = evaluate(toRPN(current));

            if (!Number.isFinite(result)) {
                screen.textContent = 'Ошибка';
            } else {
                screen.textContent = Number(result.toFixed(2)).toString();
            }
        } catch {
            screen.textContent = 'Ошибка';
        }
    }
    else if (button.classList.contains('operation')) {
	if (current.endsWith('.')) return;
	if (current.endsWith('.')) return;
        // Если последним символом уже является операция, заменяем её
        if (/[+\-*/]$/.test(current)) {
            screen.textContent = current.slice(0, -1) + value;
        } else if (current !== '0' || value === '-') {
            screen.textContent = current + value;
        }
    }
    else if (button.classList.contains('digit')) {
        if (value === '.') {
            // Проверяем, есть ли точка в последнем числе
            const lastNumber = current.split(/[+\-*/()]/).pop();

            if (lastNumber.includes('.')) return;

            if (current === '0' || current === 'Ошибка') {
                screen.textContent = '0.';
            } else if (/[+\-*/(]$/.test(current)) {
                screen.textContent += '0.';
            } else {
                screen.textContent += '.';
            }
        } else if (current === '0' || current === 'Ошибка') {
            screen.textContent = value;
        } else {
            screen.textContent += value;
        }
    }
    else if (button.classList.contains('bracket')) {
        if (current === '0' || current === 'Ошибка') {
            screen.textContent = value;
        } else {
            screen.textContent += value;
        }
    }
}

// Перевод выражения в обратную польскую запись
function toRPN(expression) {
    const output = [];
    const stack = [];
    const tokens = expression.match(/\d+(?:\.\d+)?|\.\d+|[+\-*/()]/g);

    if (!tokens || tokens.join('') !== expression) {
        throw new Error('Некорректное выражение');
    }

    const priority = {
        '+': 1,
        '-': 1,
        '*': 2,
        '/': 2
    };

    for (const token of tokens) {
        if (!isNaN(token)) {
            output.push(token);
        } else if (token === '(') {
            stack.push(token);
        } else if (token === ')') {
            while (stack.length && stack[stack.length - 1] !== '(') {
                output.push(stack.pop());
            }

            if (!stack.length) throw new Error('Несогласованные скобки');
            stack.pop();
        } else {
            while (
                stack.length &&
                stack[stack.length - 1] !== '(' &&
                priority[stack[stack.length - 1]] >= priority[token]
            ) {
                output.push(stack.pop());
            }

            stack.push(token);
        }
    }

    while (stack.length) {
        const operator = stack.pop();
        if (operator === '(') throw new Error('Несогласованные скобки');
        output.push(operator);
    }

    return output.join(' ');
}

// Вычисление выражения в обратной польской записи
function evaluate(expression) {
    const stack = [];

    for (const token of expression.split(' ')) {
        if (!isNaN(token)) {
            stack.push(Number(token));
        } else {
            const b = stack.pop();
            const a = stack.pop();

            if (a === undefined || b === undefined) {
                throw new Error('Некорректное выражение');
            }

            switch (token) {
                case '+': stack.push(a + b); break;
                case '-': stack.push(a - b); break;
                case '*': stack.push(a * b); break;
                case '/': stack.push(a / b); break;
                default: throw new Error('Неизвестная операция');
            }
        }
    }

    if (stack.length !== 1) throw new Error('Некорректное выражение');
    return stack.pop();
}

// Делегирование событий
buttons.addEventListener('click', clickHandler);
