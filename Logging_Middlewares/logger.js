// logger.js

require('dotenv').config(); // Loads variables from .env file
const fetch = require('node-fetch');

// Get the token securely from the environment variables
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;
const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";

async function Log(stack, level, pkg, message) {
  if (!ACCESS_TOKEN) {
    console.error("[ERROR] Access Token not found. Make sure it is in the .env file.");
    return;
  }
  
  console.log(`[LOGGING] Attempting to send: {${level}, ${pkg}, "${message}"}`);
  
  try {
    const response = await fetch(LOG_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[API ERROR] Failed to send log. Status: ${response.status}. Response: ${errorText}`);
    } else {
      console.log(`[SUCCESS] Log accepted by the server.`);
    }
  } catch (error) {
    console.error('[NETWORK ERROR] Could not send log:', error);
  }
}

// Make the function available to other files
module.exports = { Log };