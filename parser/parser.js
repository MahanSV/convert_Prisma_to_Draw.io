function parseModels(schema) {
    const models = [];
    const nativeTypes = ['String', 'Int', 'Float', 'Boolean', 'DateTime', 'Json', 'BigInt', 'Decimal', 'Bytes'];

    // پیدا کردن تمام بلاک‌های model
    const modelRegex = /model\s+(\w+)\s+{([\s\S]*?)}/g;
    let match;

    while ((match = modelRegex.exec(schema)) !== null) {
        const modelName = match[1];
        const body = match[2];

        const fields = [];
        const lines = body.split('\n');

        for (let line of lines) {
            line = line.trim();
            // نادیده گرفتن خطوط خالی، کامنت‌ها و ویژگی‌های سطح مدل مثل @@map
            if (!line || line.startsWith('//') || line.startsWith('@@')) continue;

            // پارس کردن فیلد: نام، تایپ، علامت سوال، براکت، و بقیه атрибутها
            const fieldMatch = line.match(/^(\w+)\s+([\w]+)(\?)?(\[\])?\s*(.*)/);
            if (fieldMatch) {
                const name = fieldMatch[1];
                const type = fieldMatch[2];
                const isOptional = fieldMatch[3] === '?';
                const isList = fieldMatch[4] === '[]';
                const attrs = fieldMatch[5] || '';

                const isId = attrs.includes('@id');
                const isUnique = attrs.includes('@unique');

                // فیلد زمانی رلیشن (شیء) هست که لیست باشه یا کلمه @relation داشته باشه
                const isRelation = isList || attrs.includes('@relation');

                let relationFromFields = [];
                let relationToFields = [];

                if (isRelation) {
                    // استخراج فیلدهای رلیشن (مثلا fields: [authorId])
                    const fromMatch = attrs.match(/fields:\s*\[([^\]]+)\]/);
                    const toMatch = attrs.match(/references:\s*\[([^\]]+)\]/);
                    if (fromMatch) relationFromFields = fromMatch[1].split(',').map(s => s.trim());
                    if (toMatch) relationToFields = toMatch[1].split(',').map(s => s.trim());
                }

                fields.push({
                    name,
                    type,
                    kind: isRelation ? 'object' : 'scalar',
                    isList,
                    isRequired: !isOptional,
                    isId,
                    isUnique,
                    relationName: isRelation ? name : null,
                    relationFromFields,
                    relationToFields,
                });
            }
        }

        models.push({ name: modelName, fields });
    }

    return models;
}

module.exports = { parseModels };