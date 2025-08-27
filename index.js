import dotenv from "dotenv"

dotenv.config({
    path: "./.env"
})

console.log(process.env.username)
console.log(process.env.database)
console.log("Start my awesome project");
