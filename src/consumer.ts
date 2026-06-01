import { kafka } from "./kafka";
import dontenv from "dotenv";
dontenv.config();
const consumer = kafka.consumer({
  groupId: process.env.KAFKA_GROUP_ID ?? "default-group",
});

async function startConsumer() {
  try {

    console.log("Starting Kafka consumer...");
    await consumer.connect();
    await consumer.subscribe({
      topic: process.env.KAFKA_TOPIC ?? "default-topic",
      fromBeginning: true,
    });
    await consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        console.log(`Received message: ${message?.value?.toString()}`);
      },
    });
  } catch (error) {
    console.error("Error occurred while starting consumer:", error);
  }
}

startConsumer();