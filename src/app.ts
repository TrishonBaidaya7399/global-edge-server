import express, { Application } from "express";
import cors from "cors";
import router from "./app/routes";
import cookieParser from "cookie-parser";
import notFound from "./app/middleware/notFound";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";

const app: Application = express();

app.use(
  cors({
    origin: [
      "http://localhost:3002",
      "https://gadget-grid-admin.vercel.app",
      "http://localhost:3000",
      "http://localhost:3002",
      "http://192.168.0.112:3000",
      "http://192.168.0.112:3002",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1", router);

app.use(globalErrorHandler);

app.use(notFound);

export default app;
