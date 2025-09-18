// Configuración del proyecto
export const CONFIG = {
  // Información de la red local
  RPC_URL: "http://localhost:8545",
  CHAIN_ID: 31337, // Chain ID típico de Anvil/Hardhat local
  
  // Información del contrato
  CONTRACT_ADDRESS: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  
  // Información de la cuenta
  PRIVATE_KEY: "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
  ACCOUNT_ADDRESS: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
  
  // Configuración de gas
  GAS_LIMIT: 300000,
  GAS_PRICE: "20000000000", // 20 gwei
  
  // Valores de ejemplo para testing
  TEST_VALUES: {
    STORE_VALUES: [42, 100, 255, 1000],
    PAYMENT_AMOUNTS: ["0.01", "0.1", "0.5", "1.0"] // en ETH
  }
};

// Función para validar la configuración
export function validateConfig(): boolean {
  try {
    // Validar que la clave privada tenga el formato correcto
    if (!CONFIG.PRIVATE_KEY.startsWith('0x') || CONFIG.PRIVATE_KEY.length !== 66) {
      throw new Error('Clave privada inválida');
    }
    
    // Validar que la dirección del contrato tenga el formato correcto
    if (!CONFIG.CONTRACT_ADDRESS.startsWith('0x') || CONFIG.CONTRACT_ADDRESS.length !== 42) {
      throw new Error('Dirección del contrato inválida');
    }
    
    // Validar que la dirección de la cuenta tenga el formato correcto
    if (!CONFIG.ACCOUNT_ADDRESS.startsWith('0x') || CONFIG.ACCOUNT_ADDRESS.length !== 42) {
      throw new Error('Dirección de la cuenta inválida');
    }
    
    return true;
  } catch (error) {
    console.error('Error en la configuración:', error);
    return false;
  }
}
