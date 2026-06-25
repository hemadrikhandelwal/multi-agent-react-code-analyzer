import { parse } from "@babel/parser";

export const parseAst = (code) => {
  try {
    const ast = parse(code, {
      sourceType: "module",
      plugins: ["jsx"],
    });

    // 🔥 LIGHTWEIGHT SUMMARY ONLY
    const summary = {
      functions: 0,
      useState: 0,
      loops: 0,
      jsxElements: 0,
    };

    const traverse = (node) => {
      if (!node || typeof node !== "object") return;

      if (node.type === "FunctionDeclaration") summary.functions++;
      if (node.type === "ArrowFunctionExpression") summary.functions++;
      if (node.type === "CallExpression" && node.callee.name === "useState")
        summary.useState++;
      if (node.type === "ForStatement" || node.type === "WhileStatement")
        summary.loops++;
      if (node.type === "JSXElement") summary.jsxElements++;

      for (let key in node) {
        const child = node[key];
        if (Array.isArray(child)) {
          child.forEach(traverse);
        } else {
          traverse(child);
        }
      }
    };

    traverse(ast);

    return {
      success: true,
      summary,
    };
  } catch (error) {
    return {
      success: false,
      summary: null,
      error: error.message,
    };
  }
};