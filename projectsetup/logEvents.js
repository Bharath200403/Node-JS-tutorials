const { format} = require("date-fns");
const { v4: uuidv4 } = require("uuid");

const fs = require("fs");
const fsPromises = require("fs").promises;
const path = require("path");

console.log("testing!");

const logEvents = async (message) => {
    const dateTime = `${format(new Date(), "yyyy-MM-dd HH:mm:ss")}`;
    const logItem = `${dateTime}\t${uuidv4()}\t${message}\n`;
    console.log(logItem);
    try {
        await fsPromises.appendFile(path.join(__dirname, "logs", "log.txt"), logItem);

    } catch (err) {
        console.error(err);
    }
}

module.exports = logEvents;

// const now = new Date();
// const formattedDate = format(now, "yyyy-MM-dd HH:mm:ss");
// console.log(`Current date and time: ${formattedDate}`);
// const uniqueId = uuidv4();
// console.log(`Generated UUID: ${uniqueId}`);