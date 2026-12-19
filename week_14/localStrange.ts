// key-value を引数で受け取り、localStorage に保存する関数
export function save<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value))
  }
  
  // key を引数で受け取り、localStorage から値を取得する関数
  export function load<T>(key: string): T | null {
    const item = localStorage.getItem(key)
  
    if (item === null) {
      return null
    }
  
    return JSON.parse(item) as T
  }