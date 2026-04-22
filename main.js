// 1-masala
const path = require("path");

const newPath1 = path.join("/home", "user", "documents", "notes.txt");
console.log(newPath1);

// 2-masala
const files = ["document.pdf", "photo.jpeg", "archive.zip"];

files.forEach((file) => {
  console.log(path.extname(file));
});

// 3-masala
const originalPath = "D:/movies/horror/movie.mkv";

const newPath3 = path.join("E:/", path.relative("D:/", originalPath));

console.log(newPath3);

// 4-masala
const os = require("os");

const username = os.userInfo().username;
const homeDir = os.homedir();

console.log("Foydalanuvchi:", username);

// 5-masala
const networks = os.networkInterfaces();

for (let name in networks) {
  networks[name].forEach((net) => {
    if (net.family === "IPv4") {
      console.log(`Interfeys: ${name}, IP: ${net.address}, MAC: ${net.mac}`);
    }
  });
}
