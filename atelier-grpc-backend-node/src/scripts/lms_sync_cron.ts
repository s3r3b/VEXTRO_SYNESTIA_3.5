import cron from 'node-cron';

// Run every 12 hours
cron.schedule('0 */12 * * *', () => {
  console.log("Fetching new lecture PDFs from LMS API and downloading to The Atelier...");
});
