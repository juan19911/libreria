const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'zephyr.proxy.rlwy.net',
  port: 20864,
  user: 'root',
  password: 'qNnuCPFNvcGIkemzZRHhuYbqvWRSDBPS',
  database: 'railway'
});

connection.connect((err) => {
  if (err) {
    console.log('Error al conectar:', err.message);
    return;
  }
  console.log('Conexión exitosa a MySQL!');
  connection.end();
});