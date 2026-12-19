import { save, load } from './localStrange.ts'

interface User {
  name: string
  age: number
}

// 保存
save<User>("user", { name: "太郎", age: 20 })

// 読み込み
const user = load<User>("user")

if (user !== null) {
  console.log(user.name)
}