const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// GET /bfhl
app.get("/bfhl", (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// POST /bfhl
app.post("/bfhl", (req, res) => {
    try {
        const data = req.body?.data || [];
        
        const numbers = [];
        const alphabets = [];

        data.forEach(item => {
            const strVal = String(item);
            if (/^[0-9]+$/.test(strVal)) {
                numbers.push(strVal);
            } else if (/^[a-zA-Z]$/.test(strVal)) {
                alphabets.push(strVal);
            }
        });

        res.status(200).json({
            is_success: true,
            user_id: "sanvi_nahar_31082004",
            email: "sanvinahar230695@acropolis.in",
            roll_number: "0827CI231117",
            numbers: numbers,
            alphabets: alphabets
        });
    } catch (error) {
        res.status(500).json({
            is_success: false,
            message: error.message
        });
    }
});

// Start local port only when run directly (not under serverless)
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
