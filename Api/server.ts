import app from "./src/app";

const port = 3000;

app.listen(port, () => {
  console.log(`API démarrée sur http://localhost:${port}`);
  console.log(`Swagger sur http://localhost:${port}/api-docs`);
});
