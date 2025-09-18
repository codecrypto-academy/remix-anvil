import { StorageContract } from './StorageContract';

// Clave privada del address que desplegó el contrato
const PRIVATE_KEY = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

async function main() {
  try {
    console.log("🚀 Iniciando interacción con el contrato Storage...\n");
    
    // Crear instancia del contrato
    const storageContract = new StorageContract(PRIVATE_KEY);
    
    // Mostrar información inicial
    await storageContract.getInfo();
    
    console.log("\n=== EJEMPLOS DE USO ===");
    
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
    process.exit(1);
  }
}

// Función para demostrar consultas de balance de diferentes direcciones
async function demonstrateBalanceQueries() {
  console.log("\n=== DEMOSTRACIÓN DE CONSULTAS DE BALANCE ===");
  
  const storageContract = new StorageContract(PRIVATE_KEY);
  
  // Consultar balance de la cuenta actual
  await storageContract.getBalance();
  
  // Consultar balance de otra dirección (ejemplo)
  const anotherAddress = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8";
  await storageContract.getBalanceOf(anotherAddress);
}

// Ejecutar el programa principal
if (require.main === module) {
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

export { main, demonstrateBalanceQueries };
