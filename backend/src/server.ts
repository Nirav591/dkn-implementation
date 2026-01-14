import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const port = process.env.PORT ? Number(process.env.PORT) : 5000;

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
