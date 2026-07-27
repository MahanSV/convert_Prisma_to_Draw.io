const fs = require("fs");
const path = require("path");
const { readSchema } = require("./parser/schema");
const { parseModels } = require("./parser/parser");
const { generateDrawioXML } = require("./generator/drawio");

async function main() {
    try {
        console.log("📖 در حال خواندن اسکما...");
        const schema = readSchema();

        console.log("🔍 در حال پارس مدل‌ها...");
        const models = parseModels(schema); // اینجا await رو حذف کردیم
        console.log(`✅ ${models.length} مدل پیدا شد.`);

        console.log("🎨 در حال ساخت XML برای Draw.io...");
        const xml = generateDrawioXML(models);

        const outputDir = path.join(process.cwd(), "output");
        if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

        const outputPath = path.join(outputDir, "erd.drawio");
        fs.writeFileSync(outputPath, xml, "utf-8");

        console.log(`🎉 فایل با موفقیت ساخته شد: ${outputPath}`);
        console.log("👉 حالا این فایل رو توی https://app.diagrams.net باز کن.");
    } catch (err) {
        console.error("❌ خطا:", err);
    }
}

main();