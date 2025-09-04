import { 
  type User, 
  type InsertUser, 
  type Receipt, 
  type InsertReceipt,
  type BlockchainTransaction,
  type InsertBlockchainTransaction,
  type CountryNode,
  type InsertCountryNode,
  type OnboardingData
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Receipt management
  getReceipt(id: string): Promise<Receipt | undefined>;
  getReceiptsByUser(userId: string): Promise<Receipt[]>;
  createReceipt(receipt: InsertReceipt): Promise<Receipt>;
  updateReceipt(id: string, updates: Partial<Receipt>): Promise<Receipt | undefined>;
  
  // Blockchain transactions
  getBlockchainTransaction(id: string): Promise<BlockchainTransaction | undefined>;
  getBlockchainTransactions(limit?: number): Promise<BlockchainTransaction[]>;
  getBlockchainTransactionsByUser(userId: string): Promise<BlockchainTransaction[]>;
  createBlockchainTransaction(transaction: InsertBlockchainTransaction): Promise<BlockchainTransaction>;
  
  // Country nodes
  getCountryNode(id: string): Promise<CountryNode | undefined>;
  getCountryNodeByCode(countryCode: string): Promise<CountryNode | undefined>;
  getCountryNodes(): Promise<CountryNode[]>;
  createCountryNode(node: InsertCountryNode): Promise<CountryNode>;
  updateCountryNode(id: string, updates: Partial<CountryNode>): Promise<CountryNode | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private receipts: Map<string, Receipt>;
  private blockchainTransactions: Map<string, BlockchainTransaction>;
  private countryNodes: Map<string, CountryNode>;

  constructor() {
    this.users = new Map();
    this.receipts = new Map();
    this.blockchainTransactions = new Map();
    this.countryNodes = new Map();
    
    // Initialize with sample country nodes and demo data
    this.initializeCountryNodes();
    this.initializeDemoData();
  }

  private initializeCountryNodes() {
    const nodes: InsertCountryNode[] = [
      {
        countryCode: "IN",
        countryName: "India",
        nodeAddress: "0x1234567890abcdef1234567890abcdef12345678",
        publicKey: "04a1b2c3d4e5f6...",
        authorityName: "Ministry of Finance - India",
        contactEmail: "blockchain@finmin.gov.in",
        isActive: true,
        uptime: "99.8"
      },
      {
        countryCode: "DE",
        countryName: "Germany", 
        nodeAddress: "0xabcdef1234567890abcdef1234567890abcdef12",
        publicKey: "04f6e5d4c3b2a1...",
        authorityName: "Bundesfinanzministerium",
        contactEmail: "blockchain@bundesfinanzministerium.de",
        isActive: true,
        uptime: "99.9"
      }
    ];

    nodes.forEach(node => {
      const id = randomUUID();
      const countryNode: CountryNode = {
        ...node,
        id,
        createdAt: new Date(),
        lastSyncTime: new Date()
      };
      this.countryNodes.set(id, countryNode);
    });
  }

  private initializeDemoData() {
    // Create a demo user (Raj)
    const demoUserId = "demo-user-raj";
    const demoUser: User = {
      id: demoUserId,
      username: "raj_patel",
      password: "demo123",
      role: "user",
      firstName: "Raj",
      lastName: "Patel",
      email: "raj.patel@example.com",
      homeCountry: "IN",
      panNumber: "ABCDE1234F",
      aadhaarNumber: "1234 5678 9012",
      foreignCountry: "DE",
      tinNumber: "12 345 678 901",
      workPermitNumber: "DE-WP-2024-123456",
      did: "did:taxbridge:in-de:raj2024demo",
      mti: "MTI-DE-IN-2024-5847",
      createdAt: new Date()
    };
    this.users.set(demoUserId, demoUser);

    // Create demo receipts uploaded by government authorities
    const demoReceipts = [
      {
        title: "German Income Tax Q4 2024",
        description: "Income tax payment for Q4 2024 - Verified by Bundesfinanzministerium",
        amount: "1250.00",
        currency: "EUR",
        taxType: "income_tax",
        issuingCountry: "DE",
        issuingAuthority: "Bundesfinanzministerium - Germany",
        receiptDate: new Date("2024-12-15"),
        verificationStatus: "verified"
      },
      {
        title: "German Social Security Contribution",
        description: "Social security contribution for employment period Oct-Dec 2024",
        amount: "380.75",
        currency: "EUR", 
        taxType: "social_security",
        issuingCountry: "DE",
        issuingAuthority: "Deutsche Rentenversicherung",
        receiptDate: new Date("2024-12-01"),
        verificationStatus: "verified"
      },
      {
        title: "German VAT Refund",
        description: "VAT refund for business expenses - Under verification",
        amount: "225.50",
        currency: "EUR",
        taxType: "vat",
        issuingCountry: "DE", 
        issuingAuthority: "Bundeszentralamt für Steuern",
        receiptDate: new Date("2024-12-20"),
        verificationStatus: "pending"
      },
      {
        title: "German Church Tax",
        description: "Church tax payment for 2024 - Automatically verified",
        amount: "89.25",
        currency: "EUR",
        taxType: "church_tax",
        issuingCountry: "DE",
        issuingAuthority: "Bundesfinanzministerium - Germany", 
        receiptDate: new Date("2024-11-30"),
        verificationStatus: "verified"
      }
    ];

    demoReceipts.forEach((receiptData, index) => {
      const receiptId = `demo-receipt-${index + 1}`;
      const ipfsHash = `Qm${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
      const blockchainTxId = `0x${Math.random().toString(16).substring(2, 66)}`;
      const zkpProof = `zkp_${Math.random().toString(36).substring(2, 15)}`;

      const receipt: Receipt = {
        id: receiptId,
        userId: demoUserId,
        ...receiptData,
        ipfsHash,
        blockchainTxId,
        zkpProof,
        uploadedAt: new Date(),
        verifiedAt: receiptData.verificationStatus === "verified" ? new Date() : null
      };
      this.receipts.set(receiptId, receipt);

      // Create corresponding blockchain transaction
      const txId = `demo-tx-${index + 1}`;
      const blockchainTx: BlockchainTransaction = {
        id: txId,
        blockNumber: `${45820 + index}`,
        transactionHash: blockchainTxId,
        transactionType: "zkp_verification",
        fromCountry: "DE",
        toCountry: "IN",
        userId: demoUserId,
        receiptId: receiptId,
        amount: receiptData.amount,
        currency: receiptData.currency,
        metadata: {
          taxType: receiptData.taxType,
          issuingAuthority: receiptData.issuingAuthority,
          verificationMethod: "government_node_upload"
        },
        status: "confirmed",
        timestamp: new Date()
      };
      this.blockchainTransactions.set(txId, blockchainTx);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Receipt methods
  async getReceipt(id: string): Promise<Receipt | undefined> {
    return this.receipts.get(id);
  }

  async getReceiptsByUser(userId: string): Promise<Receipt[]> {
    return Array.from(this.receipts.values())
      .filter(receipt => receipt.userId === userId)
      .sort((a, b) => new Date(b.uploadedAt!).getTime() - new Date(a.uploadedAt!).getTime());
  }

  async createReceipt(insertReceipt: InsertReceipt): Promise<Receipt> {
    const id = randomUUID();
    const receipt: Receipt = {
      ...insertReceipt,
      id,
      uploadedAt: new Date(),
      verifiedAt: null
    };
    this.receipts.set(id, receipt);
    return receipt;
  }

  async updateReceipt(id: string, updates: Partial<Receipt>): Promise<Receipt | undefined> {
    const receipt = this.receipts.get(id);
    if (!receipt) return undefined;
    
    const updatedReceipt = { ...receipt, ...updates };
    this.receipts.set(id, updatedReceipt);
    return updatedReceipt;
  }

  // Blockchain transaction methods
  async getBlockchainTransaction(id: string): Promise<BlockchainTransaction | undefined> {
    return this.blockchainTransactions.get(id);
  }

  async getBlockchainTransactions(limit: number = 50): Promise<BlockchainTransaction[]> {
    return Array.from(this.blockchainTransactions.values())
      .sort((a, b) => new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime())
      .slice(0, limit);
  }

  async getBlockchainTransactionsByUser(userId: string): Promise<BlockchainTransaction[]> {
    return Array.from(this.blockchainTransactions.values())
      .filter(tx => tx.userId === userId)
      .sort((a, b) => new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime());
  }

  async createBlockchainTransaction(insertTransaction: InsertBlockchainTransaction): Promise<BlockchainTransaction> {
    const id = randomUUID();
    const transaction: BlockchainTransaction = {
      ...insertTransaction,
      id,
      timestamp: new Date()
    };
    this.blockchainTransactions.set(id, transaction);
    return transaction;
  }

  // Country node methods
  async getCountryNode(id: string): Promise<CountryNode | undefined> {
    return this.countryNodes.get(id);
  }

  async getCountryNodeByCode(countryCode: string): Promise<CountryNode | undefined> {
    return Array.from(this.countryNodes.values()).find(node => node.countryCode === countryCode);
  }

  async getCountryNodes(): Promise<CountryNode[]> {
    return Array.from(this.countryNodes.values());
  }

  async createCountryNode(insertNode: InsertCountryNode): Promise<CountryNode> {
    const id = randomUUID();
    const node: CountryNode = {
      ...insertNode,
      id,
      createdAt: new Date(),
      lastSyncTime: new Date()
    };
    this.countryNodes.set(id, node);
    return node;
  }

  async updateCountryNode(id: string, updates: Partial<CountryNode>): Promise<CountryNode | undefined> {
    const node = this.countryNodes.get(id);
    if (!node) return undefined;
    
    const updatedNode = { ...node, ...updates, lastSyncTime: new Date() };
    this.countryNodes.set(id, updatedNode);
    return updatedNode;
  }
}

export const storage = new MemStorage();
