import amqp from "amqplib";

let channel = null;

//  Connect RabbitMQ (once per service)
export async function connectRabbit() {
  if (process.env.NODE_ENV === "test") {
    console.log("🐇 Skipping RabbitMQ in test mode");
    channel = { publish: () => {} }; // fake channel
    return;
  }
  try {
    const connection = await amqp.connect(process.env.RABBIT_URL || "amqp://localhost");
    channel = await connection.createChannel();
    console.log(" Connected to RabbitMQ");

    // optional exchange for events
    await channel.assertExchange("events", "topic", { durable: true });

    return channel;
  } catch (err) {
    console.error(" RabbitMQ connection failed:", err.message);
  }
}

//  Get current channel anywhere in project
export function getChannel() {
  if (!channel) throw new Error(" RabbitMQ channel not created yet");
  return channel;
}
