const localtunnel = require('localtunnel');
const fs = require('fs');

(async () => {
  try {
    console.log('Connecting to localtunnel...');
    const tunnel = await localtunnel({ port: 8000 });

    const url = tunnel.url;
    console.log('Your Bitcoin Price Tracker is now publicly available at:');
    console.log(url);

    // Write URL to file
    fs.writeFileSync('/home/user/bitcoin-price-tracker/tunnel-url.txt', url);
    console.log('\nURL saved to tunnel-url.txt');
    console.log('\nPress Ctrl+C to stop the tunnel');

    tunnel.on('close', () => {
      console.log('Tunnel closed');
    });

    // Keep the process alive
    await new Promise(() => {});
  } catch (error) {
    console.error('Error creating tunnel:', error);
    process.exit(1);
  }
})();
