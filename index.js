import fs from "fs";
import path from "path";
import mime from "mime-types";

export async function handler(event) {
  const baseDir = process.cwd();
  

  const requestedPath = decodeURIComponent(event.rawPath || "/");

  const filePath = path.join(
    baseDir,
    requestedPath === "/" ? "index.html" : requestedPath
  );

  const resolvedPath = path.resolve(filePath);

  // Prevent access outside the project directory
  if (!resolvedPath.startsWith(baseDir + path.sep)) {
    return {
      statusCode: 403,
      body: "Forbidden",
    };
  }
  // Prevent access outside the project directory

  // Check whether file exists
  if (!fs.existsSync(resolvedPath)) {
    return {
      statusCode: 404,
      body: "Not Found",
    };
  }

  // Read file as Base64
  const content = fs.readFileSync(resolvedPath, "base64");

  return {
    statusCode: 200,
    headers: {
      "Content-Type":
        mime.lookup(resolvedPath) || "application/octet-stream",
    },
    body: content,
    isBase64Encoded: true,
  };
  
}
