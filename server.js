const express = require('express');
const app = express();

const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

/* =========================
   ✅ SUCCESS ROUTE
========================= */
app.get('/success', (req, res) => {
    res.json({
        success: true,
        message: "Everything is working!"
    });
});

/* =========================
   ❌ ERROR ROUTE (intentional)
========================= */
app.get('/error', (req, res, next) => {
    next(new Error("This is a forced error!"));
});

/* =========================
   🚫 404 HANDLER
========================= */
app.use((req, res, next) => {
    const err = new Error("Route Not Found");
    err.status = 404;
    next(err);
});

/* =========================
   ⚠️ ERROR MIDDLEWARE
   (MUST BE LAST)
========================= */
app.use((err, req, res, next) => {
    console.error("Error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Something went wrong"
    });
});

/* =========================
   🚀 START SERVER
========================= */
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});