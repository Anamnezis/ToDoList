const buttonShowAddForm = document.getElementById('showAddForm');
const buttonShowToDoList = document.getElementById('showToDoList');
const buttonClearToDoList = document.getElementById('clearToDoList');
const buttonShowActiveItems = document.getElementById('showActiveItems');
const buttonShowCompletedItems = document.getElementById('showCompletedItems');
const buttonClearCompletedItems = document.getElementById('clearCompletedItems');
const mainContainer = document.getElementById('mainContainer');
const counterTotal = document.getElementById('counterTotal');
const counterActive = document.getElementById('counterActive');
const counterCompleted = document.getElementById('counterCompleted');


function uuidv4() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

let toDoList = JSON.parse(localStorage.getItem('toDoList'));

if (!buttonShowAddForm || !mainContainer) {
    console.error('Не найдены необходимые элементы DOM');
}

function saveList() {
    localStorage.setItem('toDoList', JSON.stringify(toDoList))
}

function showToDoList(list = toDoList) {
    removeAll();
    const itemsList = document.createElement('div');
    itemsList.className = 'itemsList';
    for (let item of list) {
        const itemCard = document.createElement('div');
        itemCard.className = 'itemCard';
        itemCard.dataset.id = item.id;
        item.editor = false;

        const itemTitle = document.createElement('h2');
        itemTitle.textContent = item.title;
        if (item.title.length > 14) {
            itemTitle.style.fontSize = '0.75em';
        }
        if (item.completed) {
            itemCard.classList.add('completed');
        }

        const itemDescription = document.createElement('p');
        itemDescription.textContent = item.description;

        const deleteButton = document.createElement('button');
        deleteButton.innerText = 'Удалить';

        if (deleteButton) {
            deleteButton.addEventListener('click', () => {
                toDoList = toDoList.filter(task => task.id !== item.id);
                itemCard.appendChild(document.createElement('input'));
                saveList();
                showCounterTasks()
                showToDoList();
            })
        }

        const ckeckBoxCompleted = document.createElement('input');
        ckeckBoxCompleted.type = 'checkbox';

        if (ckeckBoxCompleted) {
            ckeckBoxCompleted.addEventListener('change', (event) => {
                if (event.target.checked) {
                    itemCard.classList.add('completed');
                    item.completed = true;
                    saveList();
                    checkerToDoList();
                    showCounterTasks()
                } else {
                    itemCard.classList.remove('completed');
                    item.completed = false;
                    saveList();
                    checkerToDoList();
                    showCounterTasks()
                }
            })
        }

        if (item.completed) {
            ckeckBoxCompleted.checked = true;
        } else {
            ckeckBoxCompleted.checked = false;
        }

        if (itemCard) {
            itemCard.addEventListener('dblclick', () => {
                if (!item.editor) {
                    itemTitle.remove();
                    itemDescription.remove();
                    item.editor = true;

                    const addForm = document.createElement('form');
                    addForm.setAttribute('id', 'addForm');
                    mainContainer.appendChild(addForm);
                    itemCard.prepend(addForm);

                    const inputEditDescription = document.createElement('textarea');
                    inputEditDescription.value = item.description;
                    inputEditDescription.setAttribute('placeholder', 'Опишите задачу');
                    inputEditDescription.setAttribute('name', 'description');

                    addForm.prepend(inputEditDescription);

                    const inputEditTitle = document.createElement('input');
                    inputEditTitle.setAttribute('type', 'text');
                    inputEditTitle.setAttribute('id', 'title');
                    inputEditTitle.setAttribute('name', 'title');
                    inputEditTitle.setAttribute('value', item.title);
                    inputEditTitle.setAttribute('placeholder', 'Укажите наименование задачи');
                    addForm.prepend(inputEditTitle);

                    const buttonSubmit = document.createElement('button');
                    buttonSubmit.textContent = 'Изменить задачу';
                    addForm.appendChild(buttonSubmit);

                    addForm.addEventListener("submit", function (event) {
                        event.preventDefault();
                        title = new FormData(event.target).get('title')
                        description = new FormData(event.target).get('description')

                        if (title.length && description.length) {
                            item.editor = false;
                            item.title = title;
                            item.description = description;
                            saveList();
                            removeAll();
                            showCounterTasks();
                            showToDoList();
                        } else {
                            alert('Все поля должны быть заполнены');
                        }
                    })

                    const buttonBack = document.createElement('button');
                    buttonBack.textContent = 'Отменить редактирование';
                    addForm.appendChild(buttonBack);
                    if (buttonBack) {
                        buttonBack.addEventListener("click", () => showToDoList(toDoList))
                    }
                }
            })
        }

        itemCard.appendChild(itemTitle);
        itemCard.appendChild(itemDescription);
        itemCard.appendChild(deleteButton);
        itemCard.appendChild(ckeckBoxCompleted);
        itemsList.appendChild(itemCard);
    }
    mainContainer.appendChild(itemsList);
}

function showCounterTasks() {
    let activeTasks = 0;
    let completedTasks = 0;

    for (let item of toDoList) {
        if (item.completed) {
            completedTasks = completedTasks + 1
        } else {
            activeTasks = activeTasks + 1
        };
    }

    counterTotal.innerText = 'Всего задач: ' + toDoList.length;
    counterActive.innerText = 'Активные задачи: ' + activeTasks;
    counterCompleted.innerText = 'Выполненные задачи: ' + completedTasks;
}

function showActiveItems() {
    removeAll();
    const activeToDoList = toDoList.filter(item => !item.completed);
    showToDoList(activeToDoList);
}

function showCompletedItems() {
    removeAll();
    const completedToDoList = toDoList.filter(item => item.completed);
    showToDoList(completedToDoList);
}

function clearCompletedItems() {
    toDoList = toDoList.filter(item => !item.completed);
    saveList();
    checkerToDoList();
    showCounterTasks();
    showToDoList();
}

function showAddForm() {
    removeAll();

    const addForm = document.createElement('form');
    addForm.setAttribute('id', 'addForm');
    mainContainer.appendChild(addForm);

    const labelTitle = document.createElement('label');
    labelTitle.textContent = 'Наименование задачи';
    labelTitle.setAttribute('for', 'title');
    addForm.appendChild(labelTitle);

    const inputTitle = document.createElement('input');
    inputTitle.setAttribute('type', 'text');
    inputTitle.setAttribute('id', 'title');
    inputTitle.setAttribute('name', 'title');
    inputTitle.setAttribute('placeholder', 'Укажите наименование задачи');
    addForm.appendChild(inputTitle);

    const labelDescription = document.createElement('label');
    labelDescription.textContent = 'Описание задачи';
    labelDescription.setAttribute('for', 'description');
    addForm.appendChild(labelDescription);

    const inputDescription = document.createElement('textarea');
    inputDescription.setAttribute('id', 'description');
    inputDescription.setAttribute('name', 'description');
    inputDescription.rows = '10';
    addForm.appendChild(inputDescription);

    const buttonSubmit = document.createElement('button');
    buttonSubmit.textContent = 'Добавить задачу';
    addForm.appendChild(buttonSubmit);

    mainContainer.appendChild(addForm);

    addForm.addEventListener("submit", function (event) {
        event.preventDefault();
        addItem(event);
    })
}

function addItem(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const title = formData.get('title');
    const description = formData.get('description');

    const newItem = {
        id: uuidv4(),
        title,
        description,
        completed: false,
        editor: false
    }

    if (title.length && description.length) {
        toDoList.push(newItem);
        saveList();
        checkerToDoList();
        showCounterTasks();
        showToDoList();
    } else {
        alert('Все поля должны быть заполнены');
    }
}

function removeAll() {
    const allChildren = mainContainer.children
    if (allChildren.length !== 0) {
        [...allChildren].forEach(list => list.remove());
    }
}

function clearToDoList() {
    toDoList = [];
    saveList();
    checkerToDoList();
    showCounterTasks();
    showToDoList();
}

function checkerToDoList() {
    const activeToDoList = toDoList.filter(item => !item.completed);
    const completedToDoList = toDoList.filter(item => item.completed);

    if (!toDoList.length) {
        buttonClearCompletedItems.style.display = 'none';
        buttonShowCompletedItems.style.display = 'none';
        buttonShowActiveItems.style.display = 'none';
        buttonShowToDoList.style.display = 'none';
        buttonClearToDoList.style.display = 'none';
    } else if (toDoList.length) {
        buttonShowToDoList.style.display = 'block';
        buttonShowActiveItems.style.display = 'block';
        buttonClearToDoList.style.display = 'block';
    }

    if (!activeToDoList.length) {
        buttonShowActiveItems.style.display = 'none';
    } else {
        buttonShowActiveItems.style.display = 'block';
    }

    if (!completedToDoList.length) {
        buttonShowCompletedItems.style.display = 'none';
        buttonClearCompletedItems.style.display = 'none';
    } else {
        buttonShowCompletedItems.style.display = 'block';
        buttonClearCompletedItems.style.display = 'block';
    }
}

checkerToDoList();
showCounterTasks();
showToDoList();

if (buttonShowAddForm) {
    buttonShowAddForm.addEventListener('click', showAddForm)
}
if (buttonShowToDoList) {
    buttonShowToDoList.addEventListener('click', () => showToDoList(toDoList))
}
if (buttonClearToDoList) {
    buttonClearToDoList.addEventListener('click', clearToDoList)
}
if (buttonShowActiveItems) {
    buttonShowActiveItems.addEventListener('click', showActiveItems)
}
if (buttonShowCompletedItems) {
    buttonShowCompletedItems.addEventListener('click', showCompletedItems)
}
if (buttonClearCompletedItems) {
    buttonClearCompletedItems.addEventListener('click', () => clearCompletedItems(toDoList))
}