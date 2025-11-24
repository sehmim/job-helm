const mammoth = require("mammoth");
const fs = require("fs");

mammoth.extractRawText({ path: "src/lib/Sehmim_Haque.docx" })
    .then(function (result) {
        var text = result.value; // The raw text
        console.log(text);
    })
    .catch(function (err) {
        console.log(err);
    });
