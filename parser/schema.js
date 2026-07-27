const fs = require("fs");
const path = require("path");

function readSchema() {
    const filePath = path.join(process.cwd(), "prisma", "schema.prisma");
    return fs.readFileSync(filePath, "utf-8");
}

module.exports = { readSchema };