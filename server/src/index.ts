
import express from 'express';
import cors from 'cors';
import routes from './routes/routes.js';
import db from './db/db';

const app = express();
const port = 3333;
// The API has no login, so by default only this computer can reach it.
// Add authentication before setting HOST_BIND to expose it on a network.
const host = process.env.HOST_BIND || '127.0.0.1';
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000').split(',');

app.use(express.json());
app.use(cors({ origin: allowedOrigins }));
app.use(routes);

app.get('/', (req: any, res: { send: (arg0: string) => void; }) =>{
	res.send('Bem-vindo à sua aplicação de gerenciamento de clientes!');
});

db.sync().then(() => {
	app.listen(port, host, () => {
	  console.log(`Server is running on http://${host}:${port}! `);
	});
  }).catch(error => {
	console.error('Erro ao sincronizar o banco de dados:', error);
  });