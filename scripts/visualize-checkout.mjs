import { spawn } from 'child_process';
import { request } from 'http';

const PORT = process.env.PORT || 3000;
const BASE = `http://localhost:${PORT}`;

function postOrder() {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      description: 'Pedido de prueba SENA',
      amount: '150000.00',
      currency: 'COP',
      buyerEmail: 'comprador@test.com',
      buyerFullName: 'Juan Perez',
    });
    const options = {
      hostname: 'localhost',
      port: PORT,
      path: '/api/orders',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
    };
    const req = request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        if (res.statusCode === 201) resolve(JSON.parse(data));
        else reject(new Error(`POST /api/orders failed: ${res.statusCode} ${data}`));
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function waitForServer() {
  return new Promise((resolve, reject) => {
    const retry = (attempt) => {
      const req = request(`${BASE}/health`, (res) => {
        if (res.statusCode === 200) resolve();
        else if (attempt < 30) setTimeout(() => retry(attempt + 1), 500);
        else reject(new Error('Server did not start'));
      });
      req.on('error', () => {
        if (attempt < 30) setTimeout(() => retry(attempt + 1), 500);
        else reject(new Error('Server did not start'));
      });
      req.end();
    };
    retry(0);
  });
}

async function main() {
  const serverProcess = spawn('node', ['src/app.js'], { stdio: 'inherit', shell: true });
  let opened = false;

  try {
    console.log('Waiting for server...');
    await waitForServer();
    console.log('Server is up. Creating test order...');
    const order = await postOrder();
    console.log(`\nOrder created: ${JSON.stringify(order, null, 2)}`);
    const checkoutUrl = `${BASE}/checkout/${order.referenceCode}`;
    console.log(`\nCheckout URL: ${checkoutUrl}`);
    
    const cmd = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
    spawn(cmd, [checkoutUrl], { shell: true, stdio: 'ignore' });
    opened = true;
    console.log('Browser opened. Press Ctrl+C to stop the server.\n');
  } catch (err) {
    console.error('Error:', err.message);
    if (!opened) {
      console.log('\nMake sure the server is running with: npm run dev');
      console.log('Then create an order with:');
      console.log('  curl -X POST http://localhost:3000/api/orders \\');
      console.log('    -H "Content-Type: application/json" \\');
      console.log('    -d \'{"description":"Test","amount":"150000.00","currency":"COP","buyerEmail":"a@b.com","buyerFullName":"Juan"}\'');
      console.log('Then visit: http://localhost:3000/checkout/<referenceCode>');
    }
    serverProcess.kill();
    process.exit(1);
  }
}

main();
