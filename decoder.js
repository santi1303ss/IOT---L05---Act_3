const axios = require('axios');

const url = 'https://mpab3475e4567ee98b2d.free.beeceptor.com/data';

function decodificarHex(hexData) {
  if (typeof hexData !== 'string') {
    throw new Error('hexData debe ser texto');
  }

  if (!/^[0-9a-fA-F]{24}$/.test(hexData)) {
    throw new Error('hexData debe tener 24 caracteres hexadecimales');
  }

  const buffer = Buffer.from(hexData, 'hex');

  return {
    temperatura: buffer.readFloatLE(0),
    humedad: buffer.readFloatLE(4),
    presion: buffer.readFloatLE(8)
  };
}

async function decodificarDatos() {
  try {
    const response = await axios.get(url);
    const registros = Array.isArray(response.data) ? response.data : [response.data];

    const registrosConHexData = registros.filter(
      (registro) =>
        typeof registro.hexData === 'string' &&
        registro.hexData.length > 0
    );

    registrosConHexData.forEach((registro) => {
      const datos = decodificarHex(registro.hexData);

      console.log(`Dispositivo: ${registro.device}`);
      console.log(`Fecha: ${registro.timestamp}`);
      console.log(`Temperatura: ${datos.temperatura.toFixed(2)} °C`);
      console.log(`Humedad: ${datos.humedad.toFixed(2)} %`);
      console.log(`Presión: ${datos.presion.toFixed(2)} hPa`);
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
}

decodificarDatos();
