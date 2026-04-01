const express = require("express");
const app = express();

app.use(express.json());

let caregivers = [];

app.get("/", (req, res) => {
  res.send("Welcome");
});

// CREATE
app.post("/caregivers", (req, res) => {
  const caregiver = req.body;

  if (!caregiver.id || !caregiver.name) {
    return res.status(400).json({ message: "id and name are required" });
  }

  caregivers.push(caregiver);
  res.status(201).json({
    message: "Caregiver added successfully",
    data: caregiver,
  });
});

// RETRIEVE
app.get("/caregivers", (req, res) => {
  let result = caregivers;

  const { role, location } = req.query;

  if (role) {
    result = result.filter((c) => c.role.toLowerCase() === role.toLowerCase());
  }

  if (location) {
    result = result.filter(
      (c) => c.location.toLowerCase() === location.toLowerCase(),
    );
  }

  res.json(result);
});

// Get caregiver by ID
app.get("/caregivers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const caregiver = caregivers.find((c) => c.id === id);

  if (!caregiver) {
    return res.status(404).json({ message: "Caregiver not found" });
  }

  res.json(caregiver);
});

// UPDATE
app.put("/caregivers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = caregivers.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Caregiver not found" });
  }

  caregivers[index] = { ...caregivers[index], ...req.body };
  res.json({
    message: "Caregiver updated successfully",
    data: caregivers[index],
  });
});

// DELETE - Delete caregiver by ID
app.delete("/caregivers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  caregivers = caregivers.filter((c) => c.id !== id);
  res.json({ message: "Caregiver deleted successfully" });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




