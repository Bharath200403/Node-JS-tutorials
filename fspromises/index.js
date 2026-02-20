// file system module with promises
const fsPromise = require("fs").promises;
const path = require("path");

const fileOps = async () => {
    try {
        const data = await fsPromise.readFile(path.join(__dirname, "files", "sample.txt"), "utf8");
        console.log(data);
        // await fsPromise.unlink(path.join(__dirname, "files", "starter.txt"));
        await fsPromise.writeFile(path.join(__dirname, "files", "promise.txt"), data);
        await fsPromise.appendFile(path.join(__dirname, "files", "promise.txt"), "\n\nThis file was created using promises");
        await fsPromise.rename(path.join(__dirname, "files", "promise.txt"), path.join(__dirname, "files", "promiseRenamed.txt"));
        const newData = await fsPromise.readFile(path.join(__dirname, "files", "promiseRenamed.txt"), "utf8");
        console.log(newData);
    } catch (err) {
        console.error(err);
    }
}

fileOps();
console.log("File operations using promises");