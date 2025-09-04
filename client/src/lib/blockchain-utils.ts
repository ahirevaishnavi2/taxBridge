/**
 * Blockchain simulation utilities for TaxBridge
 * These functions simulate blockchain operations for demo purposes
 */

export interface SimulatedBlock {
  number: number;
  hash: string;
  previousHash: string;
  timestamp: Date;
  transactions: SimulatedTransaction[];
  merkleRoot: string;
}

export interface SimulatedTransaction {
  hash: string;
  type: "zkp_verification" | "credit_settlement" | "dtaa_update" | "mti_registration";
  fromCountry: string;
  toCountry: string;
  amount?: number;
  currency?: string;
  userId?: string;
  receiptId?: string;
  metadata: Record<string, any>;
}

export class BlockchainSimulator {
  private static instance: BlockchainSimulator;
  private blocks: SimulatedBlock[] = [];
  private pendingTransactions: SimulatedTransaction[] = [];
  private currentBlockNumber = 45820;

  private constructor() {
    this.initializeGenesisBlock();
  }

  static getInstance(): BlockchainSimulator {
    if (!BlockchainSimulator.instance) {
      BlockchainSimulator.instance = new BlockchainSimulator();
    }
    return BlockchainSimulator.instance;
  }

  private initializeGenesisBlock(): void {
    const genesisBlock: SimulatedBlock = {
      number: this.currentBlockNumber,
      hash: this.generateHash(),
      previousHash: "0x000000000000000000000000000000000000000000000000000000000000000",
      timestamp: new Date(),
      transactions: [],
      merkleRoot: this.generateHash()
    };
    this.blocks.push(genesisBlock);
  }

  private generateHash(): string {
    return `0x${Math.random().toString(16).substring(2, 66)}`;
  }

  private calculateMerkleRoot(transactions: SimulatedTransaction[]): string {
    if (transactions.length === 0) return this.generateHash();
    // Simplified merkle root calculation
    const hashes = transactions.map(tx => tx.hash);
    return `0x${hashes.join('').slice(0, 64)}`;
  }

  addTransaction(transaction: Omit<SimulatedTransaction, 'hash'>): string {
    const hash = this.generateHash();
    const fullTransaction: SimulatedTransaction = {
      ...transaction,
      hash
    };
    
    this.pendingTransactions.push(fullTransaction);
    
    // Auto-mine block if we have enough transactions or after a delay
    if (this.pendingTransactions.length >= 3) {
      this.mineBlock();
    } else {
      // Mine block after a short delay for demo purposes
      setTimeout(() => this.mineBlock(), 2000);
    }
    
    return hash;
  }

  private mineBlock(): void {
    if (this.pendingTransactions.length === 0) return;

    const previousBlock = this.blocks[this.blocks.length - 1];
    const newBlock: SimulatedBlock = {
      number: ++this.currentBlockNumber,
      hash: this.generateHash(),
      previousHash: previousBlock.hash,
      timestamp: new Date(),
      transactions: [...this.pendingTransactions],
      merkleRoot: this.calculateMerkleRoot(this.pendingTransactions)
    };

    this.blocks.push(newBlock);
    this.pendingTransactions = [];
  }

  getLatestBlocks(count: number = 10): SimulatedBlock[] {
    return this.blocks.slice(-count).reverse();
  }

  getBlock(blockNumber: number): SimulatedBlock | undefined {
    return this.blocks.find(block => block.number === blockNumber);
  }

  getTransaction(hash: string): SimulatedTransaction | undefined {
    for (const block of this.blocks) {
      const transaction = block.transactions.find(tx => tx.hash === hash);
      if (transaction) return transaction;
    }
    return undefined;
  }

  verifyIntegrity(): boolean {
    for (let i = 1; i < this.blocks.length; i++) {
      const currentBlock = this.blocks[i];
      const previousBlock = this.blocks[i - 1];
      
      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }
    }
    return true;
  }

  getNetworkStats() {
    const totalTransactions = this.blocks.reduce((sum, block) => sum + block.transactions.length, 0);
    const avgBlockTime = this.blocks.length > 1 
      ? (this.blocks[this.blocks.length - 1].timestamp.getTime() - this.blocks[0].timestamp.getTime()) / (this.blocks.length - 1)
      : 0;

    return {
      totalBlocks: this.blocks.length,
      totalTransactions,
      avgBlockTime: Math.round(avgBlockTime / 1000), // in seconds
      latestBlockNumber: this.currentBlockNumber,
      pendingTransactions: this.pendingTransactions.length
    };
  }
}

// ZKP (Zero-Knowledge Proof) simulation utilities
export class ZKPGenerator {
  static generateProof(data: {
    taxAmount: number;
    taxType: string;
    payerIdentity: string;
    issuingAuthority: string;
  }): string {
    // Simulate ZKP generation
    const proof = {
      pi_a: this.generateG1Point(),
      pi_b: this.generateG2Point(),
      pi_c: this.generateG1Point(),
      protocol: "groth16",
      curve: "bn254"
    };
    
    return `zkp_${btoa(JSON.stringify(proof)).slice(0, 32)}`;
  }

  static verifyProof(proof: string, publicInputs: any[]): boolean {
    // Simulate ZKP verification
    if (!proof.startsWith('zkp_')) return false;
    
    // In a real implementation, this would verify the cryptographic proof
    // For demo purposes, we'll simulate a high success rate
    return Math.random() > 0.05; // 95% success rate
  }

  private static generateG1Point(): [string, string] {
    return [
      `0x${Math.random().toString(16).substring(2, 66)}`,
      `0x${Math.random().toString(16).substring(2, 66)}`
    ];
  }

  private static generateG2Point(): [[string, string], [string, string]] {
    return [
      this.generateG1Point(),
      this.generateG1Point()
    ];
  }
}

// IPFS simulation utilities
export class IPFSSimulator {
  private static files: Map<string, any> = new Map();

  static async uploadFile(file: File | Buffer | string): Promise<string> {
    // Simulate IPFS hash generation
    const hash = `Qm${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    
    // Store file simulation
    this.files.set(hash, {
      content: file,
      uploadTime: new Date(),
      size: typeof file === 'string' ? file.length : file instanceof Buffer ? file.length : file.size
    });
    
    return hash;
  }

  static async retrieveFile(hash: string): Promise<any | null> {
    return this.files.get(hash) || null;
  }

  static async pinFile(hash: string): Promise<boolean> {
    // Simulate pinning operation
    const file = this.files.get(hash);
    if (file) {
      file.pinned = true;
      return true;
    }
    return false;
  }

  static getStorageStats() {
    const totalFiles = this.files.size;
    const totalSize = Array.from(this.files.values()).reduce((sum, file) => sum + file.size, 0);
    
    return {
      totalFiles,
      totalSize,
      pinnedFiles: Array.from(this.files.values()).filter(file => file.pinned).length
    };
  }
}

// Export singleton instance
export const blockchain = BlockchainSimulator.getInstance();
