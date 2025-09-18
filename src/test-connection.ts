import { ethers } from 'ethers';
import { CONFIG, validateConfig } from './config';

/**
 * Script para probar la conexión con la red local
 */
async function testConnection(): Promise<void> {
  console.log("🔍 Probando conexión con la red local...\n");
  
  try {
    // Validar configuración
    if (!validateConfig()) {
      throw new Error('Configuración inválida');
    }
    
    // Crear provider
    const provider = new ethers.JsonRpcProvider(CONFIG.RPC_URL);
    
    // Verificar conexión
    console.log("1. Verificando conexión con la red...");
    const network = await provider.getNetwork();
    console.log(`   ✅ Conectado a la red: ${network.name} (Chain ID: ${network.chainId})`);
    
    // Verificar que la cuenta tiene ETH
    console.log("\n2. Verificando balance de la cuenta...");
    const balance = await provider.getBalance(CONFIG.ACCOUNT_ADDRESS);
    console.log(`   ✅ Balance: ${ethers.formatEther(balance)} ETH`);
    
    if (balance === 0n) {
      console.log("   ⚠️  Advertencia: La cuenta no tiene ETH. Asegúrate de que Anvil esté ejecutándose.");
    }
    
    // Verificar que el contrato existe
    console.log("\n3. Verificando contrato...");
    const contractCode = await provider.getCode(CONFIG.CONTRACT_ADDRESS);
    
    if (contractCode === '0x') {
      console.log("   ❌ Error: No se encontró código en la dirección del contrato");
      console.log("   Asegúrate de que el contrato esté desplegado correctamente");
    } else {
      console.log(`   ✅ Contrato encontrado (${contractCode.length} bytes de código)`);
    }
    
    // Verificar número de bloque
    console.log("\n4. Verificando estado de la red...");
    const blockNumber = await provider.getBlockNumber();
    console.log(`   ✅ Último bloque: ${blockNumber}`);
    
    console.log("\n🎉 ¡Conexión exitosa! El proyecto está listo para usar.");
    
  } catch (error) {
    console.error("❌ Error de conexión:", error);
    console.log("\n🔧 Posibles soluciones:");
    console.log("1. Asegúrate de que Anvil esté ejecutándose: anvil");
    console.log("2. Verifica que la RPC URL sea correcta: http://localhost:8545");
    console.log("3. Confirma que el contrato esté desplegado");
    process.exit(1);
  }
}

// Ejecutar si es llamado directamente
if (require.main === module) {
  testConnection();
}

export { testConnection };
