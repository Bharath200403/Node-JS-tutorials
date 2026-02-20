const fs = require("fs");
const path = require("path");

fs.readFile("./files/starter.txt", "utf8", (err, data) => {
    if(err) throw err;
    console.log(data);
});
// using path module to create file path
fs.appendFile(path.join(__dirname, "new", "sample.txt"), "\nThis is a sample file", (err) => {
    if (err) throw err;
    console.log("File written to..");
});

fs.readFile(path.join(__dirname, "new", "sample.txt"), "utf8", (err, data) => {
    if(err) throw err;
    console.log(data);
});

//writing file asynchronously
fs.writeFile(path.join(__dirname, "new", "new1.txt"), "This is a new sample file", (err) => {
    if (err) throw err;
    console.log("File written to..");
});

//rename file
/*fs.rename(path.join(__dirname, "new", 'new1.txt'), path.join(__dirname, "new", "new2.txt"), (err) => {
    if (err) throw err;
    console.log("File renamed..");
});*/

console.log("This will run before the file is read");
//exit on uncaught error
process.on('uncaughtException', err => {
    console.error(`There was an uncaught error: ${err}`);
    process.exit(1);
});

