import { ethers } from 'ethers';

// ABI del contrato Storage
export const STORAGE_ABI = [
  "function store(uint256 num) public",
  "function retrieve() public view returns (uint256)",
  "function pagar() public payable",
  "function getBalance() public view returns (uint256)",
  "function _balances(address) public view returns (uint256)"
];

// Dirección del contrato desplegado
export const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// Configuración de la red local
export const RPC_URL = "http://localhost:8545";

export class StorageContract {
  private contract: ethers.Contract;
  private provider: ethers.JsonRpcProvider;
  private wallet: ethers.Wallet;

  constructor(privateKey: string) {
    // Crear provider para la red local
    this.provider = new ethers.JsonRpcProvider(RPC_URL);
    
    // Crear wallet con la clave privada
    this.wallet = new ethers.Wallet(privateKey, this.provider);
    
    // Crear instancia del contrato
    this.contract = new ethers.Contract(CONTRACT_ADDRESS, STORAGE_ABI, this.wallet);
  }

  /**
   * Almacena un valor en el contrato
   * @param num Valor a almacenar
   */
  async store(num: number): Promise<ethers.TransactionResponse> {
    console.log(`Almacenando valor: ${num}`);
    
    // Obtener el nonce actual
    const nonce = await this.wallet.getNonce();
    console.log(`Usando nonce: ${nonce}`);
    
    const tx = await this.contract.store(num, {
      nonce: nonce
    });
    console.log(`Transacción enviada: ${tx.hash}`);
    await tx.wait();
    console.log(`Transacción confirmada en bloque: ${tx.blockNumber}`);
    return tx;
  }

  /**
   * Recupera el valor almacenado (multiplicado por 2)
   * @returns El valor almacenado multiplicado por 2
   */
  async retrieve(): Promise<number> {
    console.log("Recuperando valor...");
    const result = await this.contract.retrieve();
    const value = Number(result);
    console.log(`Valor recuperado: ${value}`);
    return value;
  }

  /**
   * Paga al contrato (envía ETH)
   * @param amount Cantidad en ETH a enviar
   */
  async pagar(amount: string): Promise<ethers.TransactionResponse> {
    console.log(`Pagando ${amount} ETH al contrato...`);
    
    // Obtener el nonce actual
    const nonce = await this.wallet.getNonce();
    console.log(`Usando nonce: ${nonce}`);
    
    const tx = await this.contract.pagar({ 
      value: ethers.parseEther(amount),
      nonce: nonce
    });
    console.log(`Transacción de pago enviada: ${tx.hash}`);
    await tx.wait();
    console.log(`Pago confirmado en bloque: ${tx.blockNumber}`);
    return tx;
  }

  /**
   * Obtiene el balance del usuario actual
   * @returns Balance del usuario en wei
   */
  async getBalance(): Promise<bigint> {
    console.log("Obteniendo balance del usuario...");
    const balance = await this.contract.getBalance();
    console.log(`Balance del usuario: ${ethers.formatEther(balance)} ETH`);
    return balance;
  }

  /**
   * Obtiene el balance de una dirección específica
   * @param address Dirección a consultar
   * @returns Balance de la dirección en wei
   */
  async getBalanceOf(address: string): Promise<bigint> {
    console.log(`Obteniendo balance de la dirección: ${address}`);
    const balance = await this.contract._balances(address);
    console.log(`Balance de ${address}: ${ethers.formatEther(balance)} ETH`);
    return balance;
  }

  /**
   * Obtiene información del contrato y la cuenta
   */
  async getInfo(): Promise<void> {
    console.log("\n=== INFORMACIÓN DEL CONTRATO ===");
    console.log(`Dirección del contrato: ${CONTRACT_ADDRESS}`);
    console.log(`Dirección de la cuenta: ${this.wallet.address}`);
    console.log(`RPC URL: ${RPC_URL}`);
    
    const balance = await this.provider.getBalance(this.wallet.address);
    console.log(`Balance de ETH de la cuenta: ${ethers.formatEther(balance)} ETH`);
    
    const contractBalance = await this.provider.getBalance(CONTRACT_ADDRESS);
    console.log(`Balance de ETH del contrato: ${ethers.formatEther(contractBalance)} ETH`);
  }
}
