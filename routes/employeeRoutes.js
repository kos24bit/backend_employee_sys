const express = require('express');
const router = express.Router();

const {
    readEmployees,
    writeEmployees
} = require('../utils/fileHandler');


// =============================
// GET ALL EMPLOYEES
// =============================
router.get('/employees', (req, res) => {

    try {

        const employees = readEmployees();

        res.render('employees', {
            employees
        });

    } catch (error) {

        console.log(error);

        res.status(500).send('Error reading employee data');

    }

});


// =============================
// SHOW ADD EMPLOYEE FORM
// =============================
router.get('/employees/add', (req, res) => {

    res.render('addEmployee');

});


// =============================
// ADD NEW EMPLOYEE
// =============================
router.post('/employees/add', (req, res) => {

    try {

        const employees = readEmployees();

        const {
            name,
            email,
            department,
            salary
        } = req.body;

        // Create new employee object
        const newEmployee = {
            id: employees.length + 1,
            name,
            email,
            department,
            salary: Number(salary)
        };

        // Push into array
        employees.push(newEmployee);

        // Save updated array
        writeEmployees(employees);

        // Redirect back to employee list
        res.redirect('/employees');

    } catch (error) {

        console.log(error);

        res.status(500).send('Error adding employee');

    }

});


// =============================
// SHOW EDIT FORM
// =============================
router.get('/employees/edit/:id', (req, res) => {

    try {

        const employees = readEmployees();

        const employeeId = Number(req.params.id);

        const employee = employees.find(emp => emp.id === employeeId);

        if (!employee) {
            return res.status(404).send('Employee not found');
        }

        res.render('editEmployee', {
            employee
        });

    } catch (error) {

        console.log(error);

        res.status(500).send('Error loading employee');

    }

});


// =============================
// UPDATE EMPLOYEE
// =============================
router.post('/employees/edit/:id', (req, res) => {

    try {

        const employees = readEmployees();

        const employeeId = Number(req.params.id);

        const employeeIndex = employees.findIndex(
            emp => emp.id === employeeId
        );

        if (employeeIndex === -1) {
            return res.status(404).send('Employee not found');
        }

        const {
            name,
            email,
            department,
            salary
        } = req.body;

        // Update employee data
        employees[employeeIndex] = {
            id: employeeId,
            name,
            email,
            department,
            salary: Number(salary)
        };

        // Save updated data
        writeEmployees(employees);

        res.redirect('/employees');

    } catch (error) {

        console.log(error);

        res.status(500).send('Error updating employee');

    }

});


// =============================
// DELETE EMPLOYEE
// =============================
router.post('/employees/delete/:id', (req, res) => {

    try {

        const employees = readEmployees();

        const employeeId = Number(req.params.id);

        const updatedEmployees = employees.filter(
            emp => emp.id !== employeeId
        );

        writeEmployees(updatedEmployees);

        res.redirect('/employees');

    } catch (error) {

        console.log(error);

        res.status(500).send('Error deleting employee');

    }

});


// =============================
// EXPORT ROUTER
// =============================
module.exports = router;