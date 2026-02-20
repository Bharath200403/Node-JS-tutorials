// Node.js getting started
// Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. It allows you to run JavaScript code outside of a web browser, making it ideal for building server-side applications.
// Node.js global object
//console.log(global);

// Comman js imports
const os = require("os");
const path = require("path");
console.log(os.type());
console.log(os.version());
console.log(os.homedir());
console.log(os.uptime());
// os properties
// console.log(os.cpus());
// console.log(os.arch());
// console.log(os.constants);
// console.log(os.networkInterfaces());
// console.log(os.platform());
// console.log(os.release());
// console.log(os.tmpdir());
// console.log(os.userInfo());
// console.log(os.freemem());


console.log(__dirname);
console.log(__filename);

console.log(path.dirname(__filename));
console.log(path.basename(__filename));
console.log(path.extname(__filename));
console.log(path.parse(__filename));