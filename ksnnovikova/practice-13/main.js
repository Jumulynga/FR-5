let result;

function calc(oper, a, b) {
    switch(oper) {
        case 'multi':
            result = a * b;
            return result;
        case 'subtract':
            result = a - b;
            return result;
        case 'add':
            result = a + b;
            return result;
    }
 }


console.log(calc('multi', 2, 6))