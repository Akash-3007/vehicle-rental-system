const express = require('express');
const cors = require('cors');
const fs = require('fs');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// 1. FS Module Demo: Read/Write JSON
app.post('/api/log', (req, res) => {
    const data = JSON.stringify(req.body);
    fs.appendFileSync('./data/records.json', data + '\n');
    res.json({ message: 'Data logged to JSON file successfully' });
});

// 2. Auth Routes (Signup & Login)
app.post('/api/signup', async (req, res) => {
    const { firstName, lastName, email, mobile, username, password } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO users (first_name, last_name, email, mobile, username, password) VALUES (?, ?, ?, ?, ?, ?)',
            [firstName, lastName, email, mobile, username, password]
        );
        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [users] = await db.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);
        if (users.length > 0) res.json({ message: 'Login successful', user: users[0] });
        else res.status(401).json({ error: 'Invalid credentials' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Dynamic AJAX Data Route (Vehicles)
app.get('/api/vehicles', async (req, res) => {
    try {
        const [vehicles] = await db.query('SELECT * FROM vehicles');
        res.json(vehicles);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get('/api/my-bookings/:userId', async (req, res) => {
    try {
        // We must JOIN with the vehicles table to get the name AND price
        const [rows] = await db.query(
            `SELECT b.*, v.make, v.model 
             FROM bookings b 
             JOIN vehicles v ON b.vehicle_id = v.id 
             WHERE b.user_id = ?`, 
            [req.params.userId]
        );
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/bookings', async (req, res) => {
    const { userId, vehicleId, startDate, endDate } = req.body;
    
    try {
        // 1. Get the vehicle's daily rate
        const [rows] = await db.query('SELECT price_per_day FROM vehicles WHERE id = ?', [vehicleId]);
        if (rows.length === 0) return res.status(404).json({ error: "Vehicle not found" });
        
        const pricePerDay = rows[0].price_per_day;

        // 2. Calculate the days
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffInTime = end.getTime() - start.getTime();
        const diffInDays = Math.ceil(diffInTime / (1000 * 3600 * 24)) || 1; // Minimum 1 day

        const totalValue = diffInDays * pricePerDay;

        // 3. Insert into database with the total_price
        const sql = "INSERT INTO bookings (user_id, vehicle_id, start_date, end_date, total_price, status) VALUES (?, ?, ?, ?, ?, 'Confirmed')";
        await db.query(sql, [userId, vehicleId, startDate, endDate, totalValue]);

        // 4. Set vehicle to Rented
        await db.query("UPDATE vehicles SET status = 'Rented' WHERE id = ?", [vehicleId]);

        res.status(201).json({ message: "Success", totalPrice: totalValue });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});


// Cancel a booking and restore vehicle availability
app.delete('/api/bookings/:id', async (req, res) => {
    const bookingId = req.params.id;
    try {
        // 1. Find the vehicle ID associated with this booking
        const [booking] = await db.query('SELECT vehicle_id FROM bookings WHERE id = ?', [bookingId]);
        if (booking.length === 0) return res.status(404).json({ error: "Booking not found" });

        const vehicleId = booking[0].vehicle_id;

        // 2. Set the vehicle status back to 'Available'
        await db.query('UPDATE vehicles SET status = ? WHERE id = ?', ['Available', vehicleId]);

        // 3. Delete the booking record
        await db.query('DELETE FROM bookings WHERE id = ?', [bookingId]);

        res.json({ message: "Booking cancelled successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => console.log('Server running on port 5000'));