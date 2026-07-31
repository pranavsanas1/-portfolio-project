// Run with: npm run seed
// Populates your MongoDB database with starter project entries.
// Edit the array below with YOUR real projects before running.

require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("./models/Project");

const projects = [
  {
    title: "This Portfolio",
    description: "My first full-stack project — a personal portfolio site built with Node.js, Express, and MongoDB as part of my Thiranex internship.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/your-username/portfolio-project",
    order: 1,
  },
];
mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log(`Seeded ${projects.length} projects.`);
    process.exit(0);
  })
  .catch((err) => {
    console.error("Seeding failed:", err.message);
    process.exit(1);
  });
