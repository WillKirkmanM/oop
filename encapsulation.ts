class BankAccount {
    // Private property: cannot be accessed directly from outside the class.
    private _balance: number = 0;
    public readonly accountNumber: number;

    constructor(initialBalance: number) {
        this.accountNumber = Math.floor(Math.random() * 1000);
        if (initialBalance >= 0) {
            this._balance = initialBalance;
        }
    }

    // Public method (getter) to safely access the balance.
    public getBalance(): number {
        // You could add logging or permission checks here.
        return this._balance;
    }

    // Public method to deposit money.
    public deposit(amount: number): void {
        if (amount <= 0) {
            console.error("Deposit amount must be positive.");
            return;
        }
        this._balance += amount;
        console.log(`Deposited $${amount}. New balance is $${this._balance}.`);
    }

    // Public method to withdraw money.
    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.error("Withdrawal amount must be positive.");
            return;
        }
        if (amount > this._balance) {
            console.error("Insufficient funds.");
            return;
        }
        this._balance -= amount;
        console.log(`Withdrew $${amount}. New balance is $${this._balance}.`);
    }
}

const myAccount = new BankAccount(100);

// Direct access to _balance is prevented by TypeScript compiler.
// myAccount._balance = 10000; // Error: Property '_balance' is private.

// Interact with the object through its public methods.
myAccount.deposit(50);    // OK
myAccount.withdraw(30);   // OK
console.log(`Final balance: $${myAccount.getBalance()}`); // OKa