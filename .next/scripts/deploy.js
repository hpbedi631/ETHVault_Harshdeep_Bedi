const hre = require("hardhat");

async function main() {
  const DepositETH = await hre.ethers.getContractFactory("DepositETH");
  const contract = await DepositETH.deploy();

  console.log(`Contract deployed to: ${contract.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});