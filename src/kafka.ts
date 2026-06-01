import { Kafka } from "kafkajs";
import dotenv from "dotenv";
dotenv.config();

export const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID ?? "kafka-consumer-service",
  brokers: process.env.KAFKA_BROKER?.split(",") || ["localhost:9092"],
});
