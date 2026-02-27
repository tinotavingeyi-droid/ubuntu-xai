const fs = require('fs');
const files = [
  'client/src/pages/Home.tsx',
  'client/src/pages/Dashboard.tsx',
  'client/src/pages/Benchmark.tsx',
  'client/src/pages/Models.tsx'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  if (!content.includes('import logo from "@assets/')) {
    content = content.replace('import React', 'import React from "react";\nimport logo from "@assets/African_AI_Heritage_Labs_logo_1771588753036.png";\n//');
    content = content.replace(/import React from "react";\n\/\/ (from "react";)?/g, 'import React from "react";\n');
    content = content.replace(/src="\/attached_assets\/African_AI_Heritage_Labs_logo_1771588753036\.png"/g, 'src={logo}');
    fs.writeFileSync(file, content);
  }
}
