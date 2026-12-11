const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

pool.query("SELECT NOW()", (err) => {
    if (err) {
        console.error("Database connection error:", err.message);
    } else {
        console.log("Database connected successfully.");
    }
});

app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running!");
});

app.get("/api/projects", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM projects ORDER BY id ASC");
        res.json(result.rows);
    } catch (error) {
        console.error("Error fetching projects:", error.message);
        res.status(500).json({
            message: "Failed to fetch projects"
        });
    }
});

app.get("/api/projects/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query("SELECT * FROM projects WHERE id = $1", [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error("Error fetching project:", error.message);
        res.status(500).json({
            message: "Failed to fetch project"
        });
    }
});

app.post("/api/projects", async (req, res) => {
    try {
        const { title, category, problem, solution, technologies, result } = req.body;

        if (!title || !String(title).trim()) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        const query = `
            INSERT INTO projects (title, category, problem, solution, technologies, result)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *
        `;
        const values = [
            String(title).trim(),
            category || "",
            problem || "",
            solution || "",
            technologies || "",
            result || ""
        ];

        const dbResult = await pool.query(query, values);
        res.status(201).json({
            message: "Project created successfully",
            project: dbResult.rows[0]
        });
    } catch (error) {
        console.error("Error creating project:", error.message);
        res.status(500).json({
            message: "Failed to create project",
            error: error.message
        });
    }
});

app.put("/api/projects/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, category, problem, solution, technologies, result } = req.body;

        if (!title || !String(title).trim()) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        const query = `
            UPDATE projects
            SET title = $1, category = $2, problem = $3, solution = $4, technologies = $5, result = $6
            WHERE id = $7
            RETURNING *
        `;
        const values = [
            String(title).trim(),
            category || "",
            problem || "",
            solution || "",
            technologies || "",
            result || "",
            id
        ];

        const dbResult = await pool.query(query, values);

        if (dbResult.rows.length === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.json({
            message: "Project updated successfully",
            project: dbResult.rows[0]
        });
    } catch (error) {
        console.error("Error updating project:", error.message);
        res.status(500).json({
            message: "Failed to update project",
            error: error.message
        });
    }
});

app.delete("/api/projects/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query("DELETE FROM projects WHERE id = $1 RETURNING *", [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.json({
            message: "Project deleted successfully",
            project: result.rows[0]
        });
    } catch (error) {
        console.error("Error deleting project:", error.message);
        res.status(500).json({
            message: "Failed to delete project",
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
