// 第15週：メモアプリ（開始コード）
// 第14週で作った storage.ts（save / load）を使います。ここから一緒に実装していきます

import { save, load } from "./storage.ts";

interface Memo {
    id: number;
    text: string;
}

let memos:Memo[] = [];
let nextId:number = 1;

const memoInput = document.getElementById("memoInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const memoList = document.getElementById("memoList") as HTMLUListElement;
function init(): void {
    const saved = load<Memo[]>("memos");
    if (saved !== null) {
    memos = saved;
    // nextId を計算（最大のidの次の値）
    if (memos.length > 0) {
    nextId = Math.max(...memos.map(m => m.id)) + 1;
    }
    }
    render();
    }
    function render(): void {
    memoList.innerHTML = "";
    if (memos.length === 0) {
        const emptyLi = document.createElement("li");
        emptyLi.className = "empty-message";
        emptyLi.textContent = "メモがありません";
        memoList.appendChild(emptyLi);
        return;
        }
        memos.forEach((memo) => {
        const li = document.createElement("li");
        li.className = "memo-item";
        const textSpan = document.createElement("span");
        textSpan.className = "memo-text";
        textSpan.textContent = memo.text;
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "削除";
        deleteBtn.dataset.id = String(memo.id);
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        memoList.appendChild(li);
        });
    }

    function addMemo(): void {
        const text = memoInput.value.trim();
        if (text === "") {
        return;
        }
        const newMemo: Memo = {
        id: nextId++,
        text: text
        };
        memos.push(newMemo);
        save("memos", memos);
        memoInput.value = "";
        render();
        }

        function deleteMemo(id: number): void {
        memos = memos.filter((memo) => memo.id !== id);
        save("memos", memos);
        render();
        }


        addBtn.addEventListener("click", addMemo);
memoInput.addEventListener("keypress", (event: KeyboardEvent) => {
if (event.key === "Enter") {
addMemo();
}
});
// 削除ボタンのクリック（イベント委譲）
memoList.addEventListener("click", (event: MouseEvent) => {
const target = event.target as HTMLElement;
if (target.classList.contains("delete-btn")) {
const id = Number(target.dataset.id);
deleteMemo(id);
}
});
init();