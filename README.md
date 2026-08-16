# Decodificador de datos IoT

Proyecto en Node.js que consulta un endpoint público, obtiene objetos con el campo `hexData` y decodifica sus primeros 12 bytes como temperatura, humedad y presión en formato `float32 little-endian`.

## Estructura

```text
.
├── decoder.js
├── getData.js
├── package.json
├── package-lock.json
└── README.md
```

- `getData.js`: consulta el endpoint y muestra los registros que contienen `hexData`.
- `decoder.js`: convierte el valor hexadecimal en temperatura, humedad y presión.

## Requerimientos

- Node.js 18 o superior
- npm
- Conexión a Internet

## Uso

Instalar dependencias:

```bash
npm install
```

Obtener los datos hexadecimales:

```bash
node getData.js
```

Decodificar temperatura, humedad y presión:

```bash
node decoder.js
```

Endpoint utilizado:

```text
https://mpab3475e4567ee98b2d.free.beeceptor.com/data
```
