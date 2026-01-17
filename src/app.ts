interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: Date;
}

class TodoApp {
    private todos: Todo[] = [];
    private currentFilter: 'all' | 'active' | 'completed' = 'all';
    private readonly STORAGE_KEY = 'todos';

    private todoInput: HTMLInputElement;
    private addBtn: HTMLButtonElement;
    private todoList: HTMLUListElement;
    private itemCount: HTMLSpanElement;
    private clearCompletedBtn: HTMLButtonElement;
    private filterBtns: NodeListOf<HTMLButtonElement>;

    constructor() {
        this.todoInput = document.getElementById('todoInput') as HTMLInputElement;
        this.addBtn = document.getElementById('addBtn') as HTMLButtonElement;
        this.todoList = document.getElementById('todoList') as HTMLUListElement;
        this.itemCount = document.getElementById('itemCount') as HTMLSpanElement;
        this.clearCompletedBtn = document.getElementById('clearCompleted') as HTMLButtonElement;
        this.filterBtns = document.querySelectorAll('.filter-btn');

        this.loadTodos();
        this.initEventListeners();
        this.render();
    }

    private initEventListeners(): void {
        this.addBtn.addEventListener('click', () => this.addTodo());
        
        this.todoInput.addEventListener('keypress', (e: KeyboardEvent) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });

        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter as 'all' | 'active' | 'completed';
                this.setFilter(filter);
            });
        });

        window.addEventListener('storage', () => {
            this.loadTodos();
            this.render();
        });
    }

    private addTodo(): void {
        const text = this.todoInput.value.trim();
        
        if (text === '') {
            this.showInputError();
            return;
        }

        const newTodo: Todo = {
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

    private deleteTodo(id: string): void {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveTodos();
        this.render();
    }

    private toggleTodo(id: string): void {
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    private setFilter(filter: 'all' | 'active' | 'completed'): void {
        this.currentFilter = filter;
        
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });

        this.render();
    }

    private clearCompleted(): void {
        this.todos = this.todos.filter(todo => !todo.completed);
        this.saveTodos();
        this.render();
    }

    private showInputError(): void {
        this.todoInput.style.borderColor = '#ff5252';
        setTimeout(() => {
            this.todoInput.style.borderColor = '#e0e0e0';
        }, 2000);
    }

    private generateId(): string {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    private saveTodos(): void {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.todos));
    }

    private loadTodos(): void {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        if (stored) {
            this.todos = JSON.parse(stored).map((todo: any) => ({
                ...todo,
                createdAt: new Date(todo.createdAt)
            }));
        }
    }

    private render(): void {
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
