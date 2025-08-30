class Animal {
    name: string;
    constructor(name: string) { this.name = name; }
    makeSound(): void {
        console.log("Some generic animal sound");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log(`${this.name} says: Meow!`);
    }
}

class Bird extends Animal {
    makeSound(): void {
        console.log(`${this.name} says: Chirp!`);
    }
}

// This function demonstrates polymorphism. It accepts any object that is a
// subtype of Animal and calls its makeSound method. The correct method
// is executed at runtime based on the actual object's type.
function triggerSound(animal: Animal): void {
    animal.makeSound();
}

const genericAnimal = new Animal("Generic");
const garfield = new Cat("Garfield");
const tweety = new Bird("Tweety");

const animals: Animal[] = [genericAnimal, garfield, tweety];

// The same function call behaves differently depending on the object.
animals.forEach(animal => triggerSound(animal));
// Output:
// Some generic animal sound
// Garfield says: Meow!
// Tweety says: Chirp!