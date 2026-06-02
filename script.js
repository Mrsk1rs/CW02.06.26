let name = prompt("Как тебя зовут?")
alert("Привет, " + name)


let age = prompt("Сколько тебе лет?")
alert("Тебе " + age + " лет")


let color = prompt("Твой любимый цвет?")
alert("Твой лбимый цвет " + color)


let likejs = confirm("Ты любишь ДжаваСкрипт?")
console.log(likejs);

let sity = "Бишкек"
let year = 2026
let isStudent = true
console.log(typeof sity);
console.log(typeof year);
console.log(typeof isStudent);


let name = prompt("Как тебя зовут?")
let age = prompt("Сколько тебе лет?")
let game = prompt("Твоя любимая игра?")
alert("Привет, " + name + ", Тебе " + age + " лет" + ",твоя любимая игра " + game)


let game = [
    "Minecraft",
    "FNaF",
    "Brawl Stars",
    "Tesm Fortress2",
    "Cs 2",
    "Dota 2"
]
console.log(game);
console.log(game[1]);
console.log(game[3]);

game.pop()
game.shift()
console.log(game);


const Subaru = {
    Name: "Subaru",
    Suname: "Natsuki",
    age: 17,
    Deaths: 100000000n,
    curse: "rebirth"
}