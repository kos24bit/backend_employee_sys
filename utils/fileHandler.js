const fs = require('fs');

const dataPath = './data/employees.json';

// Read employee data
function readEmployees() {
    const data = fs.readFileSync(dataPath);
    return JSON.parse(data);
}

// Write employee data
function writeEmployees(data) {
    fs.writeFileSync(
        dataPath,
        JSON.stringify(data, null, 2)
    );
}

module.exports = {
    readEmployees,
    writeEmployees
};