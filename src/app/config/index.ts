import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: [path.join(process.cwd(), ".env")] });

export default {
  database_url: process.env.DATABASE_URL,
  port: process.env.PORT,
  aws_accesskey: process.env.AWS_ACCESS_KEY_ID,
  aws_secret_accesskey: process.env.AWS_SECRET_ACCESS_KEY,
  aws_region: process.env.AWS_REGION,
  aws_bucket_name: process.env.AWS_S3_BUCKET_NAME,
};
