---
id: nodejs-examples
title: "Node.js Production Code"
---

# Node.js Production Code Examples

> Complete, production-ready code using `amqplib`. Copy-paste and customize for your projects.

## 1. Connection Setup with Auto-Reconnection

```js
const amqp = require('amqplib');

class RabbitMQConnection {
  constructor(url = 'amqp://localhost') {
    this.url = url;
    this.connection = null;
    this.channel = null;
    this.reconnectTimeout = 5000;
    this.isConnecting = false;
  }

  async connect() {
    if (this.isConnecting) return;
    this.isConnecting = true;

    try {
      this.connection = await amqp.connect(this.url, { heartbeat: 30 });

      this.connection.on('error', (err) => {
        console.error('[AMQP] Connection error:', err.message);
      });

      this.connection.on('close', () => {
        console.warn('[AMQP] Reconnecting in', this.reconnectTimeout, 'ms');
        this.connection = null;
        this.channel = null;
        setTimeout(() => this.connect(), this.reconnectTimeout);
      });

      this.channel = await this.connection.createConfirmChannel();
      console.log('[AMQP] Connected successfully');
      this.isConnecting = false;
    } catch (err) {
      console.error('[AMQP] Connection failed:', err.message);
      this.isConnecting = false;
      setTimeout(() => this.connect(), this.reconnectTimeout);
    }
  }

  async close() {
    if (this.channel) await this.channel.close();
    if (this.connection) await this.connection.close();
  }
}

// Singleton — one connection for entire app
const rabbit = new RabbitMQConnection('amqp://user:pass@localhost:5672');

// Graceful shutdown
process.on('SIGINT', async () => {
  await rabbit.close();
  process.exit(0);
});
```

---

## 2. Producer with Confirms

```js
class Producer {
  constructor(connection) {
    this.channel = null;
    this.connection = connection;
  }

  async init() {
    this.channel = await this.connection.createConfirmChannel();
    await this.channel.assertExchange('tasks', 'direct', { durable: true });
    await this.channel.assertQueue('task_queue', {
      durable: true,
      arguments: {
        'x-max-priority': 10,
        'x-dead-letter-exchange': 'dlx',
      },
    });
    await this.channel.bindQueue('task_queue', 'tasks', 'new_task');
  }

  async publish(data, priority = 0) {
    const message = Buffer.from(JSON.stringify({
      id: `msg-${Date.now()}`,
      data,
      timestamp: new Date().toISOString(),
    }));

    this.channel.publish('tasks', 'new_task', message, {
      persistent: true,
      priority,
      contentType: 'application/json',
    });

    await this.channel.waitForConfirms();
    console.log('[Producer] Message confirmed');
  }
}
```

---

## 3. Consumer with Graceful Shutdown

```js
class Consumer {
  constructor(url = 'amqp://localhost') {
    this.url = url;
    this.consumerTag = null;
    this.isShuttingDown = false;
  }

  async start(queueName, handler, options = {}) {
    const { prefetch = 1 } = options;

    const conn = await amqp.connect(this.url, { heartbeat: 30 });
    this.channel = await conn.createChannel();

    await this.channel.assertQueue(queueName, { durable: true });
    await this.channel.prefetch(prefetch);

    const { consumerTag } = await this.channel.consume(queueName, async (msg) => {
      if (!msg) return;
      try {
        const data = JSON.parse(msg.content.toString());
        await handler(data, msg);
        this.channel.ack(msg);
      } catch (err) {
        const retryCount = msg.properties.headers?.['x-retry-count'] || 0;
        if (retryCount < 3) {
          this.channel.nack(msg, false, true);  // Requeue
        } else {
          this.channel.nack(msg, false, false); // DLX
        }
      }
    }, { noAck: false });

    this.consumerTag = consumerTag;

    // Graceful shutdown
    process.on('SIGINT', async () => {
      if (this.isShuttingDown) return;
      this.isShuttingDown = true;
      await this.channel.cancel(this.consumerTag);
      await new Promise(r => setTimeout(r, 5000)); // Wait for in-flight
      await conn.close();
      process.exit(0);
    });
  }
}

// Usage:
// const consumer = new Consumer();
// consumer.start('task_queue', async (data) => {
//   await processTask(data);
// }, { prefetch: 5 });
```

---

## 4. RPC Pattern (Request/Reply)

```js
const { v4: uuid } = require('uuid');

// Server
async function rpcServer(queueName, handler) {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();
  await ch.assertQueue(queueName, { durable: true });
  await ch.prefetch(1);

  ch.consume(queueName, async (msg) => {
    const request = JSON.parse(msg.content.toString());
    const result = await handler(request);
    ch.sendToQueue(msg.properties.replyTo,
      Buffer.from(JSON.stringify(result)),
      { correlationId: msg.properties.correlationId }
    );
    ch.ack(msg);
  });
}

// Client
async function rpcCall(queueName, request, timeoutMs = 10000) {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();
  const replyQueue = await ch.assertQueue('', { exclusive: true });
  const correlationId = uuid();

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('RPC timeout')), timeoutMs);

    ch.consume(replyQueue.queue, (msg) => {
      if (msg.properties.correlationId === correlationId) {
        clearTimeout(timer);
        resolve(JSON.parse(msg.content.toString()));
        conn.close();
      }
    }, { noAck: true });

    ch.sendToQueue(queueName, Buffer.from(JSON.stringify(request)), {
      correlationId,
      replyTo: replyQueue.queue,
    });
  });
}
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Should you create a new connection for every HTTP request?
**Answer:** **NEVER!** TCP connections are expensive (~3ms overhead each). At 1000 req/s = 3000ms wasted. Use **one connection per app instance** with shared channels. Rule: 1 connection per app, 1 channel per publisher/consumer, never share a channel between a producer and consumer.

### Q2: How do you handle connection failures in production?
**Answer:** Use auto-reconnection with exponential backoff. In Node.js, listen to `connection.on('close')` and `connection.on('error')` events, then reconnect after a delay. For production, consider using the `amqp-connection-manager` library which handles reconnection, channel recreation, and message buffering automatically.

---

**Next Step:** [Production Best Practices](./08-production-best-practices.md)
