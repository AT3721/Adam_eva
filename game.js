let apple = new Apple();
let adam = new Human("Adam", true, 80);
let eva = new Human("Eva", false, 60);
let adamBites = 0;
let evaBites = 0;

adam.say("Let's eat!");
eva.say("Okay!");

while (!apple.isEmpty()) {
    console.log("---");

    let random = Math.floor(Math.random() * 10);


    if (random % 2 === 0) {
        eva.eat(apple);
        evaBites++;
        console.log(`Eva's just taken 1 bite. The apple has ${apple.getWeight()} bites remaining.`);
        console.log(`Eva's current weight: ${eva.getWeight()}kg.`);
    } else {

        adam.eat(apple);
        adamBites++;
        console.log(`Adam's just taken 1 bite. Apple has ${apple.getWeight()} bites remaining.`);
        console.log(`Adam's current weight: ${adam.getWeight()}kg.`);

    }
}
console.log("---");

console.log(`Adam's current weight: ${adam.getWeight()}kg.`);
console.log(`Eva's current weight: ${eva.getWeight()}kg.`);

console.log("---");
console.log(`Eva's number of bites: ${evaBites}`);
console.log(`Adam's number of bites: ${adamBites}`);

if (adamBites > evaBites) {
    console.log("Adam ate more than Eva!");
} else if (adamBites < evaBites) {
    console.log("Eva ate more than Adam!");
} else {
    console.log("Equally eaten!");
}

console.log("---");
console.log("The END!");


