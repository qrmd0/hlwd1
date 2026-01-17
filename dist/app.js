"use strict";
class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.STORAGE_KEY = 'todos';
        this.todoInput = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.todoList = document.getElementById('todoList');
        this.itemCount = document.getElementById('itemCount');
        this.clearCompletedBtn = document.getElementById('clearCompleted');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.loadTodos();
        this.initEventListeners();
        this.render();
    }
    initEventListeners() {
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                this.setFilter(filter);
            });
        });
        window.addEventListener('storage', () => {
            this.loadTodos();
            this.render();
        });
    }
    addTodo() {
        const text = this.todoInput.value.trim();
        if (text === '') {
            this.showInputError();
            return;
        }
        const newTodo = {
            id: this.generateId(),
            text: text,
            completed: false,
            createdAt: new Date()
        };
        this.todos.push(newTodo);
        this.saveTodos();
        this.render();
        this.todoInput.value = '';
        this.todoInput.focus();
    }
    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveTodos();
        this.render();
    }
    toggleTodo(id) {
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }
    setFilter(filter) {
        this.currentFilter = filter;
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        this.render();
    }
    clearCompleted() {
        this.todos = this.todos.filter(todo => !todo.completed);
        this.saveTodos();
        this.render();
    }
    showInputError() {
        this.todoInput.style.borderColor = '#ff5252';
        setTimeout(() => {
            this.todoInput.style.borderColor = '#e0e0e0';
        }, 2000);
    }
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    saveTodos() {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.todos));
    }
    loadTodos() {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        if (stored) {
            this.todos = JSON.parse(stored).map((todo) => (Object.assign(Object.assign({}, todo), { createdAt: new Date(todo.createdAt) })));
        }
    }
    render() {
        this.todoList.innerHTML = '';
        const filteredTodos = this.todos.filter(todo => {
            switch (this.currentFilter) {
                case 'active':
                    return !todo.completed;
                case 'completed':
                    return todo.completed;
                default:
                    return true;
            }
        });
        if (filteredTodos.length === 0) {
            this.todoList.innerHTML = '<li class="empty-message">暂无待办事项</li>';
        }
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = 'todo-item';
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'todo-checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => this.toggleTodo(todo.id));
            const span = document.createElement('span');
            span.className = `todo-text ${todo.completed ? 'completed' : ''}`;
            span.textContent = todo.text;
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '删除';
            deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));
            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteBtn);
            this.todoList.appendChild(li);
        });
        const activeCount = this.todos.filter(todo => !todo.completed).length;
        this.itemCount.textContent = `${activeCount} 项待办事项`;
        this.clearCompletedBtn.style.display =
            this.todos.some(todo => todo.completed) ? 'block' : 'none';
    }
}
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
