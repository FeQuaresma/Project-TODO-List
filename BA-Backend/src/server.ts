import express from "express";
import cors from "cors";
import taskRoutes from "./routes/tasks.routes";
import tableRoutes from "./routes/tables.routes";

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/", async (req, res) => {
  res.send("API de tarefas rodando!");
});

app.use(taskRoutes);
app.use(tableRoutes);

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
