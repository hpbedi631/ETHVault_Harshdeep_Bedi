const { ethers } = require("ethers");

// Replace with your provider (e.g., local Hardhat, Anvil, Infura)
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// Replace with your private key (for test only)
const privateKey = " 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
const wallet = new ethers.Wallet(privateKey, provider);

// Replace with your contract address
const contractAddress = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266";

const abi = [
  "function deposit() payable",
  "function withdraw(uint256 amount)",
  "function balanceOf(address owner) view returns (uint256)",
  "function getContractETHBalance() view returns (uint256)"
];

const contract = new ethers.Contract(contractAddress, abi, wallet);

async function main() {
  const user = await wallet.getAddress();
  console.log("User address:", user);

  const balanceBefore = await contract.balanceOf(user);
  console.log("dETH Balance before:", ethers.formatEther(balanceBefore));

  const tx = await contract.deposit({ value: ethers.parseEther("0.01") });
  await tx.wait();
  console.log("Deposited 0.01 ETH");

  const balanceAfter = await contract.balanceOf(user);
  console.log("dETH Balance after:", ethers.formatEther(balanceAfter));
}

main().catch(console.error);
