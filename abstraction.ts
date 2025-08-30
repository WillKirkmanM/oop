// Interface defines the contract for any "drivable" vehicle.
interface Drivable {
    start(): void;
    drive(distance: number): void;
    getPosition(): number;
}

// Abstract class provides a base implementation and abstract methods.
abstract class Vehicle implements Drivable {
    protected position: number = 0;
    protected fuel: number;

    constructor(fuel: number) {
        this.fuel = fuel;
    }

    // Concrete method implemented in the abstract class.
    public getPosition(): number {
        return this.position;
    }

    // Abstract methods must be implemented by subclasses.
    abstract start(): void;
    abstract drive(distance: number): void;
    
    // Another concrete method.
    protected consumeFuel(amount: number): void {
        this.fuel -= amount;
    }
}

// A concrete class that extends the abstract class and implements the contract.
class Car extends Vehicle {
    constructor(fuel: number) {
        super(fuel);
    }
    
    // Providing implementation for abstract methods.
    public start(): void {
        console.log("Car engine started. Vroom!");
    }

    public drive(distance: number): void {
        const fuelNeeded = distance / 10; // e.g., 10 km per unit of fuel
        if (this.fuel >= fuelNeeded) {
            this.consumeFuel(fuelNeeded);
            this.position += distance;
            console.log(`Drove ${distance} km. Fuel left: ${this.fuel}`);
        } else {
            console.log("Not enough fuel to drive that far.");
        }
    }
}

const myCar: Drivable = new Car(50); // We can type it as Drivable
myCar.start();
myCar.drive(100);
console.log(`Current position: ${myCar.getPosition()} km`);