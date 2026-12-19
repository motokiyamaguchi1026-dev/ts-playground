// 第16週：Todoアプリ - 設計と基本機能（開始コード）
// 第14週で作った storage.ts（save / load）を使います。ここから一緒に実装していきます

import { save, load } from "./storage.ts";

// Todoの型定義
interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt: string
}

//  フィルターの型定義
type FilterType = "all" | "active" | "completed"

// 状態 + 初期値
let todos: Todo[] = []
let nextId = 1
let currentFilter: FilterType = "all"

// DOM要素
const todoInput = document.getElementById("todoInput") as HTMLInputElement
const addBtn = document.getElementById("addBtn") as HTMLButtonElement
const todoList = document.getElementById("todoList") as HTMLUListElement
const remainingEl = document.getElementById("remaining") as HTMLSpanElement
const filterAll = document.getElementById("filterAll") as HTMLButtonElement
const filterActive = document.getElementById("filterActive") as HTMLButtonElement
const filterCompleted = document.getElementById("filterCompleted") as HTMLButtonElement
const clearCompletedBtn = document.getElementById("clearCompletedBtn") as HTMLButtonElement



// 関数
function addTodoToList(text: string): Todo {
  // 新しいTodoを作成する
  const newTodo: Todo = {
    id: nextId++,
    text,
    completed: false,
    createdAt: new Date().toISOString()
  }

  // Todo をローカルの状態に追加
  todos.push(newTodo)
  return newTodo
}

function isDuplicate(text: string): boolean {
  return todos.some(todo => todo.text.toLowerCase() === text.toLowerCase())
}

function validateTodoText(text: string): boolean {
  // 空文字チェック
  if (text === "") {
    showError("Todoを入力してください")
    return false
  }
  // 文字数チェック
  if (text.length > 100) {
    showError("100文字以内で入力してください")
    return false
  }
  // 重複チェック
  if (isDuplicate(text)) {
    showError("同じTodoが既に存在します")
    return false
  }

  return true
}

function showError(message: string): void {
  const errorEl = document.getElementById("error") as HTMLElement
  errorEl.textContent = message
  errorEl.style.display = "block"

  setTimeout(() => {
    errorEl.style.display = "none"
  }, 3000)
}

function handleAddTodo(): void {
  // 入力値を取得
  const text = todoInput.value.trim()
  if (!validateTodoText(text)) return;

  addTodoToList(text)
  // ローカルの状態を localStorage（永続層）に保存
  save("todos", todos)
  // 入力欄をリセット
  todoInput.value = ""
  // 再描画
  render()
}

addBtn.addEventListener("click", handleAddTodo)
todoInput.addEventListener("keypress", (e: KeyboardEvent) => {
  if (e.key === "Enter") {
    handleAddTodo()
  }
})

function clearList(): void {
  // Todoリストをクリア
  todoList.innerHTML = ""
}

function showEmptyMessage(): void {
  const emptyLi = document.createElement("li")
  emptyLi.className = "empty-message"
  emptyLi.textContent = currentFilter === "all"
    ? "Todoがありません"
    : currentFilter === "active"
      ? "未完了のTodoがありません"
      : "完了済みのTodoがありません"

  todoList.appendChild(emptyLi)
}

function createCheckbox(todo: Todo): HTMLInputElement {
  const checkbox = document.createElement("input")
  checkbox.type = "checkbox"
  checkbox.checked = todo.completed
  checkbox.dataset.id = String(todo.id)
  return checkbox
}

function createTextSpan(todo: Todo): HTMLSpanElement {
  const span = document.createElement("span")
  span.textContent = todo.text
  return span
}

function createDeleteButton(todo: Todo): HTMLButtonElement {
  const deleteBtn = document.createElement("button")
  deleteBtn.textContent = "削除"
  deleteBtn.className = "delete-btn"
  deleteBtn.dataset.id = String(todo.id)
  return deleteBtn
}

function renderTodoItem(todo: Todo): void {
  // li 要素を作成（最終的に todoList に追加したいもの）
  const li = document.createElement("li")
  li.className = "todo-item"
  // もしも、既に Todo が完了済であれば、 "completed" クラスを追加する
  if (todo.completed) {
    li.classList.add("completed")
  }

  // TodoList に追加するアイテム要素を構成する - チェックボックス
  const checkbox = createCheckbox(todo)
  // TodoList に追加するアイテム要素を構成する - テキスト
  const span = createTextSpan(todo)
  // TodoList に追加するアイテム要素を構成する - 削除ボタン
  const deleteBtn = createDeleteButton(todo)

  // li 要素に、作成したチェックボックス、テキスト、削除ボタンを追加してから、todoList に追加する
  li.appendChild(checkbox)
  li.appendChild(span)
  li.appendChild(deleteBtn)

  todoList.appendChild(li)
}

function render(): void {
  clearList()
  const displayTodos = getFilteredTodos()

  if (displayTodos.length === 0) {
    showEmptyMessage()
    // 「残り: x件」の表示を更新する
    updateRemaining()

    return
  }

  // 各Todoを表示
  displayTodos.forEach(renderTodoItem)
  updateRemaining()
}

/**
 * 残りの未完了Todo件数を更新する
 */
function updateRemaining(): void {
  const remaining = todos.filter(t => !t.completed).length
  remainingEl.textContent = `残り: ${remaining}件`
}

/**
 * 指定されたIDのTodoの完了状態を切り替える
 */
function toggleTodo(id: number): void {
  const todo = todos.find(t => t.id === id)

  if (todo) {
    todo.completed = !todo.completed
    saveTodos()
    render()
  }
}

function saveTodos(): void {
  save("todos", todos)
}

/**
 * 指定されたIDのTodoを削除する
 */
function deleteTodo(id: number): void {
  const todo = todos.find(t => t.id === id)
  if (!todo) return

  const confirmd = confirm(`「${todo.text}」を削除しますか？`)
  if (!confirmd) return

  todos = todos.filter(t => t.id !== id)
  save("todos", todos)
  render()
}

todoList.addEventListener("click", (event: MouseEvent) => {
  const target = event.target as HTMLElement

  // チェックボックスがクリックされたときの処理
  if (
    target.tagName === "INPUT" &&
    target.getAttribute("type") === "checkbox"
  ) {
    const id = Number((target as HTMLInputElement).dataset.id)
    toggleTodo(id)
    return
  }

  // 削除ボタンがクリックされたときの処理
  if (target.classList.contains("delete-btn")) {
    const id = Number(target.dataset.id)
    deleteTodo(id)
  }
})

/**
 *  フィルタリング後のToDoリストを取得
 */
function getFilteredTodos(): Todo[] {
  switch (currentFilter) {
    case "all": return todos;
    case "active": return todos.filter(t => !t.completed)
    case "completed": return todos.filter(t => t.completed)
  }
}

/**
 * 適用するフィルターを設定する
 */
function setFilter(filter: FilterType): void {
  // 現在適用中のフィルターを更新する
  currentFilter = filter

  // フィルターのボタンの状態をリセットする
  filterAll.classList.remove("active")
  filterActive.classList.remove("active")
  filterCompleted.classList.remove("active")

  // 現在適用中のフィルターボタンをアクティブにする
  if (filter === "all") filterAll.classList.add("active")
  if (filter === "active") filterActive.classList.add("active")
  if (filter === "completed") filterCompleted.classList.add("active")

  render()
}

filterAll.addEventListener("click", () => setFilter("all"))
filterActive.addEventListener("click", () => setFilter("active"))
filterCompleted.addEventListener("click", () => setFilter("completed"))

function clearCompleted(): void {
  // 削除対象があるかの確認
  const completedCount = todos.filter(t => t.completed).length
  if (completedCount === 0) {
    showError("削除する完了済みTodoがありません")
    return
  }

  // 一括削除をするかの確認
  const confirmd = confirm(`${completedCount}件の完了済みTodoを削除しますか？`)
  if (!confirmd) return

  todos = todos.filter(t => !t.completed)
  save("todos", todos)
  render()
}

clearCompletedBtn.addEventListener("click", clearCompleted)

function init(): void {
  const saved = load<Todo[]>("todos")

  if (saved !== null) {
    todos = saved

    if (todos.length > 0) {
      nextId = Math.max(...todos.map(t => t.id)) + 1
    }
  }

  render()
}

init()