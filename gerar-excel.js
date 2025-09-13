const fs = require("fs");
const path = require("path");
const xlsx = require("xlsx");

const reportDir = path.join(__dirname, "mochawesome-report");
const outputExcel = path.join(reportDir, "teste-consolidado.xlsx");

const files = fs.readdirSync(reportDir).filter(f => f.endsWith(".json"));

// Array para armazenar todos os testes
let allTests = [];

// Percorre todos os JSONs
files.forEach(file => {
  const data = JSON.parse(fs.readFileSync(path.join(reportDir, file), "utf-8"));

  if (!data.results) return;

  data.results.forEach(result => {
    if (result.suites && result.suites.length > 0) {
      result.suites.forEach(suite => {
        if (suite.tests && suite.tests.length > 0) {
          suite.tests.forEach(test => {
            // Adiciona coluna 'file' para diferenciar a origem
            allTests.push({
              date: new Date(data.stats.start).toLocaleString(),
              feature: suite.title,
              scenario: test.title,
              status: test.state,
              erro : test.err.message,
            });
          });
        }
      });
    }
  });
});

// Cria a planilha Excel
const wb = xlsx.utils.book_new();
const ws = xlsx.utils.json_to_sheet(allTests);
xlsx.utils.book_append_sheet(wb, ws, "Testes");
xlsx.writeFile(wb, outputExcel);

console.log("Excel gerado em:", outputExcel);
