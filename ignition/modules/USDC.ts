import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const USDCModule = buildModule("USDCModule", (m) => {
  // USDC has 6 decimals, so 1,000,000 USDC = 1,000,000 * 10^6 = 1,000,000,000,000
  // Default to 1 million USDC initial supply
  const initialSupply = m.getParameter("initialSupply", 1_000_000_000_000n); // 1M USDC with 6 decimals

  const usdc = m.contract("USDC", [initialSupply]);

  return { usdc };
});

export default USDCModule;
