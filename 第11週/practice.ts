// ============================================
// 第11週：関数の型とインターフェース
// 演習ファイル（生徒向け）
// ============================================

// ============================================
// 課題1：基本的な計算関数
// ============================================

// 1-1. 足し算の関数を作成
// ヒント: 引数と戻り値に型注釈をつける
// ここにコードを書いてください
function add(a:number, b:number): number {
    return a + b;
  }
  
  // 1-2. 引き算の関数を作成
  // ここにコードを書いてください
  function subtract(a:number, b:number): number {
    return a - b;
  }
  
  // 1-3. 掛け算の関数を作成
  // ここにコードを書いてください
  function multiply(a:number, b:number): number {
    return a * b;
  }
  
  // テスト
  console.log("=== 計算関数 ===");
  console.log("10 + 5 =", add(10, 5));
  console.log("10 - 5 =", subtract(10, 5));
   console.log("10 * 5 =", multiply(10, 5));
  
  // ============================================
  // 課題2：配列を使った関数
  // ============================================
  
  // 2-1. 配列の合計を返す関数
  // ヒント: 引数は number[]、戻り値は number
  // ここにコードを書いてください
  function getSum(numbers:number[]): number {
    // 合計を計算して返す
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
      sum += numbers[i];
    }
    return sum;
  }
  
  // 2-2. 配列の平均を返す関数
  // ここにコードを書いてください
  function getAverage(numbers:number[]): number {
    // 平均を計算して返す
    const sum = getSum(numbers);
    return sum / numbers.length;
  }
  
  // テスト
  const scores: number[] = [80, 75, 90, 85, 70];
  console.log("\n=== 配列の関数 ===");
  console.log("点数:", scores);
  console.log("合計:", getSum(scores));
  console.log("平均:", getAverage(scores));
  
//   // ============================================
//   // 課題3：void型の関数
//   // ============================================
  
//   // 3-1. 挨拶を表示する関数（何も返さない）
//   // ヒント: 戻り値の型は void
//   // ここにコードを書いてください
  function greet(name:string): void {
    console.log("こんにちは、" + name + "さん");
  }
  
//   // 3-2. オプショナル引数を使った関数
//   // ヒント: title?: string のように書く
//   // ここにコードを書いてください
  function greetWithTitle(name:string, title?:string): void {
    if (title) {
      console.log( title + " " + name + "さん");
    } else {
      console.log( name + "さん");
    }
    // titleがあれば「○○ △△さん」、なければ「△△さん」と表示
  }
  
//   // 3-3. デフォルト引数を使った関数
//   // ヒント: greeting: string = "こんにちは" のように書く
//   // ここにコードを書いてください
  function greetWithDefault(name:string, greeting:string = "こんにちは"): void {
    console.log(greeting + "、" + name + "さん");
    // greeting + name を表示
  }
  
//   // テスト
  console.log("\n=== void型の関数 ===");
  greet("太郎");
greetWithTitle("太郎");
  greetWithTitle("太郎", "先生");
  greetWithDefault("花子");
  greetWithDefault("花子", "おはよう");
  
  // ============================================
  // 課題4：BMI計算関数
  // ============================================
  
  // 4-1. BMIを計算する関数
  // BMI = 体重(kg) ÷ 身長(m) ÷ 身長(m)
  // ここにコードを書いてください
  function calculateBMI(height:number, weight:number): number {
    let BMI = weight / (height * height); // 正しい計算式に修正
    return  BMI; // 正しい計算式に修正
  }
  
//   // 4-2. BMI判定関数（戻り値は string）
//   // 18.5未満: "やせ型"
//   // 18.5以上25未満: "標準"
//   // 25以上: "肥満"
//   // ここにコードを書いてください
  function getBMICategory(bmi:number): string {
    if (bmi < 18.5) {
      return "やせ型";
    } else if (bmi >= 18.5 && bmi < 25) {
      return "標準";
    } else if (bmi >= 25) {
      return "肥満";
    }   
    return ""; // 正しい判定に修正
  }
  
//   // テスト
  console.log("\n=== BMI計算 ===");
  const bmi1 = calculateBMI(1.7, 65);
  console.log("BMI:", bmi1.toFixed(1), "→", getBMICategory(bmi1));
  
//   // ============================================
//   // 課題5：User interface
//   // ============================================
  
//   // 5-1. User interface を定義
//   // プロパティ: name (string), age (number), email (string)
//   // ここにコードを書いてください
  interface User {
    name: string;
    age: number;
    email: string;
  }
  
//   // 5-2. Userを表示する関数
  // ここにコードを書いてください
  function printUser(user: User): void {
    console.log("名前:", user.name);
    console.log("年齢:", user.age);
    console.log("メール:", user.email);
  
  }
  
//   // 5-3. Userを作成する関数
//   // ここにコードを書いてください
  function createUser(name: string, age: number, email: string): User {
    return { name, age, email };
  
  }
  
//   // 5-4. 成人かどうか判定する関数
//   // ここにコードを書いてください
  function isAdult(user: User): boolean {
    return user.age >= 20;
  
  }
  
//   // テスト
  console.log("\n=== User interface ===");
  const user1: User = createUser("太郎", 20, "taro@example.com");
  printUser(user1);
  console.log("成人:", isAdult(user1));
  
//   // ============================================
//   // 課題6：User配列の操作
//   // ============================================
  
//   // 6-1. User配列を作成
//   // ここにコードを書いてください
//   // const users: User[] = [
//   //
//   // ];
  
//   // 6-2. 全員の情報を表示
//   console.log("\n=== ユーザー一覧 ===");
//   // ここにコードを書いてください
  
//   // 6-3. 20歳以上のユーザーだけを表示
//   console.log("\n=== 20歳以上のユーザー ===");
//   // ここにコードを書いてください
  
//   // ============================================
//   // 課題7：Product interface（発展）
//   // ============================================
  
//   // 7-1. Product interface を定義
//   // プロパティ: id (number), name (string), price (number), stock (number)
//   // ここにコードを書いてください
//   // interface Product {
//   //
//   // }
  
//   // 7-2. 商品を表示する関数
//   // ここにコードを書いてください
//   // function printProduct(product: Product): void {
//   //
//   // }
  
//   // 7-3. 在庫の合計金額を計算する関数
//   // ここにコードを書いてください
//   // function getTotalValue(products: Product[]): number {
//   //
//   // }
  
//   // 7-4. 指定金額以上の商品を抽出する関数
//   // ここにコードを書いてください
//   // function findExpensiveProducts(products: Product[], minPrice: number): Product[] {
//   //
//   // }
  
//   // テスト
//   console.log("\n=== 商品管理 ===");
//   // const products: Product[] = [
//   //     { id: 1, name: "ノート", price: 100, stock: 50 },
//   //     { id: 2, name: "ペン", price: 80, stock: 100 },
//   //     { id: 3, name: "消しゴム", price: 50, stock: 200 }
//   // ];
  
//   // products.forEach(printProduct);
//   // console.log("在庫合計金額:", getTotalValue(products), "円");
  
//   // const expensive = findExpensiveProducts(products, 80);
//   // console.log("\n80円以上の商品:");
//   // expensive.forEach(printProduct);
  
//   // ============================================
//   // 課題8：readonly プロパティ
//   // ============================================
  
//   // 8-1. readonly id を持つ Member interface を定義しよう
//   // ヒント: readonly id: number; を使う
//   // ここにコードを書いてください
//   // interface Member {
//   //     readonly id: number;
//   //     name: string;
//   //     role: string;
//   // }
  
//   // 8-2. Member 型の変数を作成しよう
//   // ここにコードを書いてください
  
//   // 8-3. id への再代入を試みてエラーを確認しよう（コメントを外す）
//   // member.id = 2;  // ← エラー！
  
//   console.log("\n=== readonly プロパティ ===");
//   // ここにコードを書いてください
  
//   // ============================================
//   // 課題9：interface を使った関数
//   // ============================================
  
//   // User interface はすでに定義されているとして使います
  
//   // 9-1. フルネームを返す関数
//   // ヒント: firstName と lastName を持つ interface を定義する
//   // ここにコードを書いてください
//   // interface FullNameUser {
//   //     firstName: string;
//   //     lastName: string;
//   //     age: number;
//   // }
  
//   // function getFullName(user: FullNameUser): string {
//   //     // "lastName firstName" の形式で返す
//   // }
  
//   // テスト
//   console.log("\n=== interface を使った関数 ===");
//   // const person = { firstName: "太郎", lastName: "山田", age: 25 };
//   // console.log(getFullName(person));  // 山田 太郎
  
//   // ============================================
//   // 課題10：Product interface の活用（発展）
//   // ============================================
  
//   // Product interface はすでに定義されているとして使います
  
//   // 10-1. 在庫ゼロの商品を抽出する関数
//   // ヒント: stock === 0 の商品だけを返す
//   // ここにコードを書いてください
//   // function getOutOfStock(products: Product[]): Product[] {
//   //
//   // }
  
//   // 10-2. 合計在庫数を返す関数
//   // ヒント: 各商品の stock を合計する
//   // ここにコードを書いてください
//   // function getTotalStock(products: Product[]): number {
//   //
//   // }
  
//   // テスト
//   console.log("\n=== Product interface の活用 ===");
//   // const products2: Product[] = [
//   //     { id: 1, name: "ノート", price: 100, stock: 50 },
//   //     { id: 2, name: "ペン", price: 80, stock: 0 },
//   //     { id: 3, name: "消しゴム", price: 50, stock: 200 },
//   //     { id: 4, name: "定規", price: 150, stock: 0 }
//   // ];
//   // const outOfStock = getOutOfStock(products2);
//   // console.log("在庫切れ商品:");
//   // outOfStock.forEach(printProduct);
//   // console.log("合計在庫数:", getTotalStock(products2));
  
//   console.log("\n=== 演習完了 ===");
  