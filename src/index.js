export default {
  // The scheduled handler is invoked by Cron Triggers
  async scheduled(controller, env, ctx) {
    // Generate a random delay between 0 and 60 seconds (0 to 60000 ms)
    // This adds a bit of randomness so it doesn't hit exactly on the 10th minute every time
    const randomDelayMs = Math.floor(Math.random() * 60000);
    console.log(`Waiting for ${randomDelayMs}ms before making the request...`);
    const url = env.SERVER_URL;

    if (!url) {
      console.error("SERVER_URL is not defined in the environment (env.SERVER_URL)");
      return;
    }
    // Sleep for the random delay
    await new Promise((resolve) => setTimeout(resolve, randomDelayMs));



    try {
      console.log(`Fetching ${url}...`);
      const response = await fetch(url);
      
      if (response.ok) {
        console.log(`Successfully pinged ${url}. Status: ${response.status}`);
      } else {
        console.error(`Received non-OK status from ${url}: ${response.status}`);
      }
    } catch (err) {
      console.error(`Failed to fetch ${url}:`, err);
    }
  },
};
