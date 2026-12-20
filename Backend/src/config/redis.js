
const { createClient } = require("redis");

const redisClient = process.env.REDIS_URL
    ? createClient({
          url: process.env.REDIS_URL
      })
    : createClient({
          socket: {
              host: process.env.REDIS_HOST,
              port: Number(process.env.REDIS_PORT_NO),
              tls: true
          },
          username: process.env.REDIS_USERNAME || "default",
          password: process.env.REDIS_PASSWORD
      });

redisClient.on("connect", () => {
    console.log("✅ Redis Connected");
});

redisClient.on("ready", () => {
    console.log("🚀 Redis Ready");
});

redisClient.on("error", (err) => {
    console.error("Redis connection error:", err.message);
});

module.exports = redisClient;
