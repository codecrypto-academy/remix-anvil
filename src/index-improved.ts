import { StorageContractImproved } from './StorageContractImproved';

// Clave privada del address que desplegó el contrato
const PRIVATE_KEY = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

async function main() {
  try {
    console.log("🚀 Iniciando interacción mejorada con el contrato Storage...\n");
    
    // Crear instancia del contrato mejorado
    const storageContract = new StorageContractImproved(PRIVATE_KEY);
    
    // Mostrar información inicial
    await storageContract.getInfo();
    
    console.log("\n=== EJEMPLOS DE USO MEJORADOS ===");
    
    // 1. Almacenar un valor
    console.log("\n1. Almacenando valor 42...");
    await storageContract.store(42);
    
    // 2. Recuperar el valor (debería ser 42 * 2 = 84)
    console.log("\n2. Recuperando valor...");
    const retrievedValue = await storageContract.retrieve();
    console.log(`Valor recuperado: ${retrievedValue} (debería ser 84)`);
    
    // 3. Pagar al contrato
    console.log("\n3. Pagando 0.1 ETH al contrato...");
    await storageContract.pagar("0.1");
    
    // 4. Verificar balance del usuario
    console.log("\n4. Verificando balance del usuario...");
    await storageContract.getBalance();
    
    // 5. Almacenar otro valor
    console.log("\n5. Almacenando valor 100...");
    await storageContract.store(100);
    
    // 6. Recuperar el nuevo valor (debería ser 100 * 2 = 200)
    console.log("\n6. Recuperando nuevo valor...");
    const newRetrievedValue = await storageContract.retrieve();
    console.log(`Nuevo valor recuperado: ${newRetrievedValue} (debería ser 200)`);
    
    // 7. Hacer otro pago
    console.log("\n7. Pagando 0.05 ETH adicionales...");
    await storageContract.pagar("0.05");
    
    // 8. Verificar balance final
    console.log("\n8. Verificando balance final...");
    await storageContract.getBalance();
    
    // 9. Mostrar información final
    console.log("\n=== INFORMACIÓN FINAL ===");
    await storageContract.getInfo();
    
    console.log("\n✅ Todas las operaciones completadas exitosamente!");
    
  } catch (error) {
    console.error("❌ Error durante la ejecución:", error);
    
    // Si es un error de nonce, sugerir reset
    if (error instanceof Error && error.message.includes('nonce')) {
      console.log("\n🔧 Sugerencia: Intenta resetear el nonce tracker:");
      console.log("await storageContract.resetNonceTracker();");
    }
    
    process.exit(1);
  }
}

// Función para probar solo operaciones de lectura (sin transacciones)
async function testReadOnly(): Promise<void> {
  console.log("📖 Probando operaciones de solo lectura...\n");
  
  try {
    const storageContract = new StorageContractImproved(PRIVATE_KEY);
    
    // Solo operaciones de lectura
    await storageContract.getInfo();
    await storageContract.retrieve();
    await storageContract.getBalance();
    
    console.log("✅ Operaciones de lectura completadas exitosamente!");
  } catch (error) {
    console.error("❌ Error en operaciones de lectura:", error);
  }
}

// Función para resetear el nonce tracker
async function resetNonce(): Promise<void> {
  console.log("🔄 Reseteando nonce tracker...\n");
  
  try {
    const storageContract = new StorageContractImproved(PRIVATE_KEY);
    await storageContract.resetNonceTracker();
    console.log("✅ Nonce tracker reseteado exitosamente!");
  } catch (error) {
    console.error("❌ Error reseteando nonce tracker:", error);
  }
}

// Ejecutar el programa principal
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.includes('--read-only')) {
    testReadOnly()
      .then(() => process.exit(0))
      .catch((error) => {
        console.error("💥 Error fatal:", error);
        process.exit(1);
      });
  } else if (args.includes('--reset-nonce')) {
    resetNonce()
      .then(() => process.exit(0))
      .catch((error) => {
        console.error("💥 Error fatal:", error);
        process.exit(1);
      });
  } else {
    main()
      .then(() => {
        console.log("\n🎉 Programa ejecutado exitosamente!");
        process.exit(0);
      })
      .catch((error) => {
        console.error("💥 Error fatal:", error);
        process.exit(1);
      });
  }
}

export { main, testReadOnly, resetNonce };
