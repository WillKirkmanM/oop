class Animal {
    name: string;
    
    constructor(name: string) {
        this.name = name;
    }
    
    move(distanceInMeters: number = 0): void {
        console.log(`${this.name} moved ${distanceInMeters}m.`);
    }
}

// Dog class inherits from Animal.
class Dog extends Animal {
    // The constructor calls the parent constructor using super().
    constructor(name: string) {
        super(name); // Must call super() first in a subclass constructor.
    }
    
    // Adds a new method specific to Dog.
    bark(): void {
        console.log("Woof! Woof!");
    }
    
    // Overriding the move method from the parent class.
    move(distanceInMeters: number = 5): void {
        console.log("Running...");
        super.move(distanceInMeters); // Optionally call the parent's method.
    }
}

const myDog = new Dog("Buddy");
myDog.bark();       // Method from Dog class.
myDog.move(10);     // Overridden method from Dog class.
console.log(myDog.name); // Property inherited from Animal class.