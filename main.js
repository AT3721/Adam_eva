class Apple {

    constructor() {
        this.weight = 10;
    };



    decrease() {
        if (this.weight > 0) {
            this.weight--;
        }
    }

    isEmpty() {
        return this.weight <= 0;
    }

    getWeight() {
        return this.weight;
    }

}

class Human {
    constructor(name, gender, weight) {
        this.name = name;
        this.gender = gender;
        this.weight = weight;
    }


    isMale() {
        return this.gender === true;
    }

    setGender(gender) {
        this.gender = gender;
    }

    checkApple(apple) {
        return !apple.isEmpty();
    }

    eat(apple) {
        if (this.checkApple(apple)) {
            apple.decrease();
            this.weight++;
        } else {
            console.log("Out of apples");
        }
    }

    say(string) {
        console.log(`${this.name} said: "${string}"`);
    }

    getName() {
        return this.name;
    }

    setName(name) {
        this.name = name;
    }

    getWeight() {
        return this.weight;
    }

    setWeight(weight) {
        this.weight = weight;
    }


}
