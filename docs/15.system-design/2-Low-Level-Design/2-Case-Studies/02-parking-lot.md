---
id: parking-lot
title: Design Parking Lot (LLD)
---

# 🚗 Design Parking Lot (LLD)

> **Teacher's Secret:** This is the most common LLD question. They want to see if you can organize complex data (Vehicles, Spots, Levels) and handle **Conflicts** (Two cars taking the same spot).

## 1. Requirement & Models
- **Vehicle:** `Car`, `Bike`, `Truck`.
- **Spot:** `Small`, `Medium`, `Large`.
- **ParkingLot:** A collection of `Levels`.

---

## 2. Visually Explained (UML)

```mermaid
classDiagram
    class Vehicle { <<abstract>> +licensePlate }
    class Car { }
    class Bike { }
    
    class ParkingSpot { +id, +isAvailable, +type }
    class Level { +floorNum, +spots }
    class ParkingLot { +levels, +entryGate, +exitGate }
    
    Vehicle <|-- Car
    Vehicle <|-- Bike
    Level o-- ParkingSpot
    ParkingLot o-- Level
```

---

## 3. The Code (TypeScript / Node.js)

In Node.js, we don't have "Threads" fighting over the same variable (mostly), but we still want to ensure a spot isn't double-booked during an `async` operation.

```typescript
enum SpotType { SMALL, MEDIUM, LARGE }

class ParkingSpot {
    private isAvailable: boolean = true;
    constructor(public id: string, public type: SpotType) {}

    assign(vehicle: Vehicle): boolean {
        if (this.isAvailable && vehicle.fitsIn(this.type)) {
            this.isAvailable = false;
            return true;
        }
        return false;
    }
}

class Level {
    private spots: ParkingSpot[] = [];
    findAvailableSpot(type: SpotType): ParkingSpot | undefined {
        return this.spots.find(s => s.type === type && s.isAvailable);
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: How do you explain 'Concurrency' in a Parking Lot?**
**Answer:** "Imagine two drivers see the last empty parking spot at the same time. If they both race towards it, they will crash. In code, even if Node.js is single-threaded, if we are waiting for a Database to respond, another request might slip in. We use **Transactions** or **Locks** to ensure only one car 'Wins' the spot."

---

**Next Step:** [Design Amazon Locker](./amazon-locker.md)
