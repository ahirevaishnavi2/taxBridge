import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  loginSchema, 
  onboardingSchema, 
  insertReceiptSchema,
  insertBlockchainTransactionSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Auth routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = loginSchema.parse(req.body);
      
      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      res.status(400).json({ message: "Invalid request data" });
    }
  });

  // Onboarding routes
  app.post("/api/onboarding", async (req, res) => {
    try {
      const data = onboardingSchema.parse(req.body);
      
      // Check if username or email already exists
      const existingUser = await storage.getUserByUsername(data.username);
      if (existingUser) {
        return res.status(409).json({ message: "Username already exists" });
      }
      
      const existingEmail = await storage.getUserByEmail(data.email);
      if (existingEmail) {
        return res.status(409).json({ message: "Email already exists" });
      }
      
      // Generate DID and MTI
      const did = `did:taxbridge:${data.homeCountry.toLowerCase()}-${data.foreignCountry.toLowerCase()}:${Math.random().toString(36).substring(2, 15)}`;
      const mti = `MTI-${data.foreignCountry.toUpperCase()}-${data.homeCountry.toUpperCase()}-2024-${Math.floor(Math.random() * 10000)}`;
      
      const user = await storage.createUser({
        ...data,
        role: "user",
        did,
        mti
      });
      
      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      res.status(400).json({ message: "Invalid request data" });
    }
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Receipt routes
  app.get("/api/receipts", async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }
      
      const receipts = await storage.getReceiptsByUser(userId);
      res.json(receipts);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/receipts/:id", async (req, res) => {
    try {
      const receipt = await storage.getReceipt(req.params.id);
      if (!receipt) {
        return res.status(404).json({ message: "Receipt not found" });
      }
      
      res.json(receipt);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/receipts", async (req, res) => {
    try {
      const receiptData = insertReceiptSchema.parse(req.body);
      
      // Generate simulated IPFS hash and blockchain transaction
      const ipfsHash = `Qm${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
      const blockchainTxId = `0x${Math.random().toString(16).substring(2, 66)}`;
      const zkpProof = `zkp_${Math.random().toString(36).substring(2, 15)}`;
      
      const receipt = await storage.createReceipt({
        ...receiptData,
        ipfsHash,
        blockchainTxId,
        zkpProof,
        verificationStatus: "verified"
      });
      
      // Create corresponding blockchain transaction
      await storage.createBlockchainTransaction({
        blockNumber: `${45820 + Math.floor(Math.random() * 100)}`,
        transactionHash: blockchainTxId,
        transactionType: "zkp_verification",
        fromCountry: receiptData.issuingCountry,
        toCountry: "IN", // Assuming home country is India
        userId: receiptData.userId,
        receiptId: receipt.id,
        amount: receiptData.amount,
        currency: receiptData.currency,
        metadata: {
          taxType: receiptData.taxType,
          issuingAuthority: receiptData.issuingAuthority
        },
        status: "confirmed"
      });
      
      res.json(receipt);
    } catch (error) {
      res.status(400).json({ message: "Invalid request data" });
    }
  });

  // Blockchain routes
  app.get("/api/blockchain/transactions", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const userId = req.query.userId as string;
      
      let transactions;
      if (userId) {
        transactions = await storage.getBlockchainTransactionsByUser(userId);
      } else {
        transactions = await storage.getBlockchainTransactions(limit);
      }
      
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/blockchain/transactions/:id", async (req, res) => {
    try {
      const transaction = await storage.getBlockchainTransaction(req.params.id);
      if (!transaction) {
        return res.status(404).json({ message: "Transaction not found" });
      }
      
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Country nodes routes
  app.get("/api/country-nodes", async (req, res) => {
    try {
      const nodes = await storage.getCountryNodes();
      res.json(nodes);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/country-nodes/:countryCode", async (req, res) => {
    try {
      const node = await storage.getCountryNodeByCode(req.params.countryCode);
      if (!node) {
        return res.status(404).json({ message: "Country node not found" });
      }
      
      res.json(node);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // DTAA checker route
  app.get("/api/dtaa/check", async (req, res) => {
    try {
      const fromCountry = req.query.from as string;
      const toCountry = req.query.to as string;
      
      if (!fromCountry || !toCountry) {
        return res.status(400).json({ message: "Both from and to countries are required" });
      }
      
      // Simulate DTAA rules lookup
      const dtaaInfo = {
        treatyExists: true,
        incomeTaxCredits: "Up to 100%",
        corporateTax: "15% withholding",
        dividendTax: "10%",
        lastUpdated: "2024-01-15",
        treatyVersion: "v2.1"
      };
      
      res.json(dtaaInfo);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
