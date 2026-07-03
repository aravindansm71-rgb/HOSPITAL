const express = require("express");
const app = express();

const doctor = require("./appolo/doctor");
const patients = require("./appolo/patients");
const pharmacy = require("./appolo/pharmacy");
const staff = require("./appolo/staff");

app.use("/doctor", doctor);
app.use("/patients", patients);
app.use("/pharmacy", pharmacy);
app.use("/staff", staff);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});