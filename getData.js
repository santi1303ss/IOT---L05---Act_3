const axios = require('axios');

const url = 'https://mpab3475e4567ee98b2d.free.beeceptor.com/data';

async function obtenerDatos() {
  try {
    const response = await axios.get(url);
    const registros = Array.isArray(response.data) ? response.data : [response.data];

    const registrosConHexData = registros.filter(
      (registro) =>
        typeof registro.hexData === 'string' &&
        registro.hexData.length > 0
    );

    console.log(registrosConHexData);
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
}

obtenerDatos();
