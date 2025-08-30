// Composition: Engine is part of a Car
class Engine {
    start() { console.log("Engine started"); }
}

class Car {
    private engine: Engine;

    constructor() {
        // The Engine is created and managed by the Car.
        // It cannot exist without the Car.
        this.engine = new Engine();
    }

    startCar() {
        this.engine.start();
        console.log("Car is ready to go.");
    }
}

const myCar = new Car(); // The engine is created inside the car.

// Aggregation: A teacher can exist without a department
class Teacher {
    constructor(public name: string) {}
}

class Department {
    teachers: Teacher[];

    constructor(teachers: Teacher[]) {
        // The Department receives existing Teacher objects.
        this.teachers = teachers;
    }
}

const teacher1 = new Teacher("Mr. Smith");
const teacher2 = new Teacher("Ms. Jones");
// Teachers exist independently.
const mathDept = new Department([teacher1, teacher2]);