export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    button.addEventListener('click', function () {
        button.remove();
    });
    document.body.appendChild(button);
}

export function createArrList(arr) {
    const list = document.createElement('ul');
    for (let i = 0; i < arr.length; i++) {
        const item = document.createElement('li');
        item.textContent = arr[i];
        item.addEventListener('mouseover', function () {
            item.title = item.textContent;
        });
        list.appendChild(item);
    }
    document.body.appendChild(list);
}

export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    function showAddress(event) {
        event.preventDefault();
        link.textContent += ' ' + link.href;
        link.removeEventListener('click', showAddress);
    }

    link.addEventListener('click', showAddress);
    document.body.appendChild(link);
}

export function createList() {
    const list = document.createElement('ul');
    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    function addItem() {
        const item = document.createElement('li');
        item.textContent = 'Пункт';
        item.addEventListener('click', function () {
            item.textContent += '!';
        });
        list.appendChild(item);
    }

    addItem();
    button.addEventListener('click', addItem);
    document.body.appendChild(list);
    document.body.appendChild(button);
}
