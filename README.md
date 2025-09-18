# TypeScript Anvil Remix - Storage Contract

Este proyecto demuestra cómo interactuar con un smart contract desplegado en una red local usando TypeScript y ethers.js.

## 📋 Descripción

El contrato `Storage` permite:
- Almacenar un valor numérico
- Recuperar el valor almacenado (multiplicado por 2)
- Realizar pagos al contrato
- Consultar balances de usuarios

## 🚀 Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn
- Anvil (Foundry) ejecutándose en `http://localhost:8545`

### Instalación

```bash
# Instalar dependencias
npm install

# Compilar TypeScript
npm run build

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar versión compilada
npm start
```

## 📁 Estructura del Proyecto

```
src/
├── StorageContract.ts    # Clase principal para interactuar con el contrato
├── index.ts             # Script principal con ejemplos básicos
├── examples.ts          # Ejemplos avanzados de uso
└── config.ts            # Configuración del proyecto
```

## 🔧 Configuración del Contrato

- **Dirección del contrato**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- **RPC URL**: `http://localhost:8545`
- **Clave privada**: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- **Address**: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`

## 💻 Uso

### Ejecución Básica

```bash
npm run dev
```

Esto ejecutará el script principal que demuestra todas las funciones del contrato.

### Ejemplos Avanzados

```typescript
import { StorageExamples } from './src/examples';

const examples = new StorageExamples();

// Ejecutar todos los ejemplos
await examples.runAllExamples();

// Ejecutar ejemplo específico
await examples.example1_StoreAndRetrieve();
```

### Uso Programático

```typescript
import { StorageContract } from './src/StorageContract';

const contract = new StorageContract("tu-clave-privada");

// Almacenar un valor
await contract.store(42);

// Recuperar el valor (será 84)
const value = await contract.retrieve();

// Pagar al contrato
await contract.pagar("0.1"); // 0.1 ETH

// Consultar balance
const balance = await contract.getBalance();
```

## 🔍 Funciones del Contrato

### `store(uint256 num)`
Almacena un valor numérico en el contrato.

### `retrieve()`
Retorna el valor almacenado multiplicado por 2.

### `pagar()`
Permite enviar ETH al contrato (función payable).

### `getBalance()`
Retorna el balance del usuario actual en el contrato.

### `_balances(address)`
Consulta el balance de una dirección específica.

## 🧪 Testing

```bash
# Ejecutar tests (cuando estén implementados)
npm test
```

## 📝 Notas Importantes

1. **Red Local**: Asegúrate de que Anvil esté ejecutándose en `http://localhost:8545`
2. **Gas**: Las transacciones usan gas, asegúrate de tener suficiente ETH en la cuenta
3. **Claves Privadas**: Nunca uses claves privadas reales en producción
4. **Confirmaciones**: Las transacciones esperan confirmación antes de continuar

## 🐛 Solución de Problemas

### Error de Conexión
- Verifica que Anvil esté ejecutándose
- Confirma que la RPC URL sea correcta

### Error de Gas
- Asegúrate de tener suficiente ETH en la cuenta
- Verifica que el contrato esté desplegado correctamente

### Error de Transacción
- Revisa que la clave privada sea correcta
- Verifica que la dirección del contrato sea válida

## 📚 Recursos Adicionales

- [Documentación de ethers.js](https://docs.ethers.org/)
- [Foundry Anvil](https://book.getfoundry.sh/anvil/)
- [Solidity](https://soliditylang.org/)
