import { StorageContract } from './StorageContract';
import { CONFIG } from './config';

/**
 * Ejemplos avanzados de uso del contrato Storage
 */
export class StorageExamples {
  private contract: StorageContract;

  constructor() {
    this.contract = new StorageContract(CONFIG.PRIVATE_KEY);
  }

  /**
   * Ejemplo 1: Flujo completo de almacenamiento y recuperación
   */
  async example1_StoreAndRetrieve(): Promise<void> {
    console.log("\n=== EJEMPLO 1: Almacenamiento y Recuperación ===");
    
    const testValues = [10, 25, 50, 100];
    
    for (const value of testValues) {
      console.log(`\nAlmacenando ${value}...`);
      await this.contract.store(value);
      
      const retrieved = await this.contract.retrieve();
      console.log(`Valor recuperado: ${retrieved} (esperado: ${value * 2})`);
      
      // Verificar que el resultado es correcto
      if (retrieved === value * 2) {
        console.log("✅ Resultado correcto!");
      } else {
        console.log("❌ Resultado incorrecto!");
      }
    }
  }

  /**
   * Ejemplo 2: Múltiples pagos y verificación de balances
   */
  async example2_MultiplePayments(): Promise<void> {
    console.log("\n=== EJEMPLO 2: Múltiples Pagos ===");
    
    const payments = ["0.01", "0.05", "0.1", "0.2"];
    let totalPaid = 0;
    
    for (const amount of payments) {
      console.log(`\nPagando ${amount} ETH...`);
      await this.contract.pagar(amount);
      
      const balance = await this.contract.getBalance();
      totalPaid += parseFloat(amount);
      
      console.log(`Balance actual: ${balance.toString()} wei`);
      console.log(`Total pagado: ${totalPaid} ETH`);
    }
  }

  /**
   * Ejemplo 3: Monitoreo de transacciones
   */
  async example3_TransactionMonitoring(): Promise<void> {
    console.log("\n=== EJEMPLO 3: Monitoreo de Transacciones ===");
    
    console.log("Enviando transacción de almacenamiento...");
    const storeTx = await this.contract.store(999);
    
    console.log(`Hash de transacción: ${storeTx.hash}`);
    console.log(`Gas usado: ${storeTx.gasLimit?.toString()}`);
    console.log(`Gas price: ${storeTx.gasPrice?.toString()}`);
    
    // Esperar confirmación
    const receipt = await storeTx.wait();
    console.log(`Confirmado en bloque: ${receipt?.blockNumber}`);
    console.log(`Gas realmente usado: ${receipt?.gasUsed?.toString()}`);
  }

  /**
   * Ejemplo 4: Manejo de errores
   */
  async example4_ErrorHandling(): Promise<void> {
    console.log("\n=== EJEMPLO 4: Manejo de Errores ===");
    
    try {
      // Intentar una operación que podría fallar
      console.log("Intentando operación normal...");
      await this.contract.store(123);
      console.log("✅ Operación exitosa");
    } catch (error) {
      console.log("❌ Error capturado:", error);
    }
  }

  /**
   * Ejemplo 5: Consultas de balance de múltiples direcciones
   */
  async example5_BalanceQueries(): Promise<void> {
    console.log("\n=== EJEMPLO 5: Consultas de Balance ===");
    
    // Direcciones de ejemplo (cuentas de Anvil por defecto)
    const addresses = [
      "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266", // Cuenta 0
      "0x70997970C51812dc3A010C7d01b50e0d17dc79C8", // Cuenta 1
      "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC", // Cuenta 2
    ];
    
    for (const address of addresses) {
      try {
        const balance = await this.contract.getBalanceOf(address);
        console.log(`Balance de ${address}: ${balance.toString()} wei`);
      } catch (error) {
        console.log(`Error consultando balance de ${address}:`, error);
      }
    }
  }

  /**
   * Ejecutar todos los ejemplos
   */
  async runAllExamples(): Promise<void> {
    console.log("🚀 Ejecutando todos los ejemplos...\n");
    
    try {
      await this.example1_StoreAndRetrieve();
      await this.example2_MultiplePayments();
      await this.example3_TransactionMonitoring();
      await this.example4_ErrorHandling();
      await this.example5_BalanceQueries();
      
      console.log("\n✅ Todos los ejemplos completados exitosamente!");
    } catch (error) {
      console.error("❌ Error ejecutando ejemplos:", error);
    }
  }
}

// Función para ejecutar ejemplos individuales
export async function runExample(exampleNumber: number): Promise<void> {
  const examples = new StorageExamples();
  
  switch (exampleNumber) {
    case 1:
      await examples.example1_StoreAndRetrieve();
      break;
    case 2:
      await examples.example2_MultiplePayments();
      break;
    case 3:
      await examples.example3_TransactionMonitoring();
      break;
    case 4:
      await examples.example4_ErrorHandling();
      break;
    case 5:
      await examples.example5_BalanceQueries();
      break;
    default:
      console.log("Número de ejemplo inválido. Use 1-5.");
  }
}
