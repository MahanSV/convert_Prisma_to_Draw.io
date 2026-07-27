function generateDrawioXML(models) {
    let cells = "";
    let cellId = 2;

    // موقعیت اولیه هر جدول
    let x = 40;
    let y = 40;
    const tableWidth = 240;
    const rowHeight = 26;
    const headerHeight = 30;
    const gapX = 80;

    // نگهداری آی‌دی هر مدل و فیلد برای رسم روابط
    const modelIds = {}; // { ModelName: cellId }
    const fieldIds = {}; // { "ModelName.fieldName": cellId }

    models.forEach((model, index) => {
        const fieldCount = model.fields.filter((f) => f.kind !== "object").length;
        const tableHeight = headerHeight + fieldCount * rowHeight;

        const tableId = cellId++;
        modelIds[model.name] = tableId;

        // خود جدول (کانتینر)
        cells += `
      <mxCell id="${tableId}" value="${model.name}" style="shape=table;startSize=30;container=1;collapsible=0;childLayout=tableLayout;fontSize=14;fillColor=#dae8fc;strokeColor=#6c8ebf;" vertex="1" parent="1">
        <mxGeometry x="${x}" y="${y}" width="${tableWidth}" height="${tableHeight}" as="geometry"/>
      </mxCell>`;

        // هر فیلد (به جز روابط object) به عنوان یک ردیف
        let rowY = 0;
        model.fields
            .filter((f) => f.kind !== "object")
            .forEach((field) => {
                const rowId = cellId++;
                const nameCellId = cellId++;
                const typeCellId = cellId++;

                fieldIds[`${model.name}.${field.name}`] = rowId;

                // نمایش نشانگرها
                let prefix = "";
                if (field.isId) prefix += "🔑 ";
                else if (field.relationName === null && isForeignKey(field, models))
                    prefix += "🔗 ";
                if (field.isUnique && !field.isId) prefix += "★ ";

                const displayType =
                    field.type + (field.isList ? "[]" : "") + (field.isRequired ? "" : "?");

                // ردیف
                cells += `
          <mxCell id="${rowId}" value="" style="shape=tableRow;horizontal=0;startSize=0;swimlaneHead=0;swimlaneBody=0;strokeColor=inherit;top=0;left=0;bottom=0;right=0;collapsible=0;dropTarget=0;fillColor=none;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;fontSize=12;" vertex="1" parent="${tableId}">
            <mxGeometry y="${headerHeight + rowY}" width="${tableWidth}" height="${rowHeight}" as="geometry"/>
          </mxCell>
          <mxCell id="${nameCellId}" value="${prefix}${field.name}" style="shape=partialRectangle;html=1;whiteSpace=wrap;connectable=0;strokeColor=inherit;overflow=hidden;fillColor=none;top=0;left=0;bottom=0;right=0;pointerEvents=1;fontSize=12;align=left;spacingLeft=6;" vertex="1" parent="${rowId}">
            <mxGeometry width="130" height="${rowHeight}" as="geometry"/>
          </mxCell>
          <mxCell id="${typeCellId}" value="${displayType}" style="shape=partialRectangle;html=1;whiteSpace=wrap;connectable=0;strokeColor=inherit;overflow=hidden;fillColor=none;top=0;left=0;bottom=0;right=0;pointerEvents=1;fontSize=12;align=left;spacingLeft=6;" vertex="1" parent="${rowId}">
            <mxGeometry x="130" width="110" height="${rowHeight}" as="geometry"/>
          </mxCell>`;

                rowY += rowHeight;
            });

        // چیدمان جداول کنار هم (هر 3 تا یه ردیف)
        x += tableWidth + gapX;
        if ((index + 1) % 3 === 0) {
            x = 40;
            y += 400;
        }
    });

    // رسم روابط (Edges)
    models.forEach((model) => {
        model.fields.forEach((field) => {
            if (field.kind === "object" && field.relationFromFields.length > 0) {
                const fromField = field.relationFromFields[0];
                const toModel = field.type;
                const toField = field.relationToFields[0];

                const sourceId = fieldIds[`${model.name}.${fromField}`];
                const targetId = fieldIds[`${toModel}.${toField}`];

                if (sourceId && targetId) {
                    const edgeId = cellId++;
                    cells += `
            <mxCell id="${edgeId}" style="edgeStyle=entityRelationEdgeStyle;fontSize=12;html=1;endArrow=ERmany;startArrow=ERone;rounded=0;exitX=1;exitY=0.5;entryX=0;entryY=0.5;" edge="1" parent="1" source="${sourceId}" target="${targetId}">
              <mxGeometry relative="1" as="geometry"/>
            </mxCell>`;
                }
            }
        });
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<mxfile host="app.diagrams.net">
  <diagram name="ERD" id="erd-1">
    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1600" pageHeight="1200" math="0" shadow="0">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        ${cells}
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`;

    return xml;
}

// چک کردن اینکه یک فیلد اسکالر، آیا FK هست یا نه
function isForeignKey(field, models) {
    for (const model of models) {
        for (const f of model.fields) {
            if (f.kind === "object" && f.relationFromFields.includes(field.name)) {
                return true;
            }
        }
    }
    return false;
}

module.exports = { generateDrawioXML };