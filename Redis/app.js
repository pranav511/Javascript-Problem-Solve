const redis = require('redis');
const client = redis.createClient();

client.connect();

// Set key with expiry 10 seconds
await client.set('name', 'Pranav', { EX: 10 });

// Get key
const value = await client.get('name');
console.log(value); // Pranav
