---
id: geospatial-mastery-19
title: Geospatial Mastery
---

# Geospatial Mastery

> MongoDB supports specialized indexes and operators for location-based data, allowing you to find "Points of Interest" within a specific area or radius.

## 1. GeoJSON Format
To use geospatial features, data must be stored as **GeoJSON** objects.

```json
{
  "name": "Central Park",
  "location": {
    "type": "Point",
    "coordinates": [ -73.96, 40.78 ] // [ Longitude, Latitude ]
  }
}
```

## 2. Geospatial Indexes
- **2dsphere**: Supports queries that calculate geometries on an earth-like sphere.
- **2d**: Used for flat surfaces (legacy or simple xy planes).
```javascript
db.places.createIndex({ location: "2dsphere" })
```

## 3. Core Query Operators

    a. $near
        - Finds documents closest to a point.
        ```javascript
        { location: { $near: { $geometry: { type: "Point", coordinates: [...] }, $maxDistance: 1000 } } }
        ```
    b. $geoWithin
        - Finds documents within a specific shape (Circle or Polygon).
    c. $geoNear (Aggregation Stage)
        - Calculates the distance between a point and all documents in a collection.
        - **Requirement:** Must be the **first stage** in an aggregation pipeline.

---

## Interview Prep
**Q1: In what order do you provide coordinates in MongoDB?**
**Answer:** MongoDB uses **[Longitude, Latitude]** order. Proving them in the reverse order (Lat/Long) is a common mistake that leads to incorrect query results.

**Q2: Why must `$geoNear` be the first stage in a pipeline?**
**Answer:** `$geoNear` relies on the geospatial index to perform its distance calculations efficiently. For MongoDB to use the index, it must process this stage before any other transformations happen to the result set.
---

**[← Previous Step](./18-indexes-optimization.md)** | **[Next Step: (Continues)](./20-capped-collections.md) →**
