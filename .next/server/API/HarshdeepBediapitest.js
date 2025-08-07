const { ethers } = require("ethers");

// Replace with your local Hardhat/Anvil/Ganache/Infura/Alchemy provider URL
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545"); 

// Replace with the deployed contract address
const contractAddress = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 ";

// Replace with the private key of a funded account on the network
const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"; // Use a test account for development
const wallet = new ethers.Wallet(privateKey, provider);

// Contract ABI (only what's needed for testing)
const abi = [
  "function deposit() payable",
  "function withdraw(uint256 amount)",
  "function balanceOf(address owner) view returns (uint256)",
  "function getContractETHBalance() view returns (uint256)",
  "event ETHDeposited(address indexed user, uint256 amount)",
  "event ETHWithdrawn(address indexed user, uint256 amount)"
];

const contract = new ethers.Contract(contractAddress, abi, wallet);

async function main() {
  // 1. Check initial balance
  const userAddress = await wallet.getAddress();
  const initialTokenBalance = await contract.balanceOf(userAddress);
  console.log("Initial dETH balance:", ethers.formatEther(initialTokenBalance));

  // 2. Deposit ETH
  const tx1 = await contract.deposit({ value: ethers.parseEther("0.01") });
  await tx1.wait();
  console.log("Deposited 0.01 ETH");

  // 3. Check updated balance
  const updatedBalance = await contract.balanceOf(userAddress);
  console.log("Updated dETH balance:", ethers.formatEther(updatedBalance));

  // 4. Withdraw some ETH
  const tx2 = await contract.withdraw(ethers.parseEther("0.005"));
  await tx2.wait();
  console.log("Withdrew 0.005 ETH");

  // 5. Final dETH balance
  const finalBalance = await contract.balanceOf(userAddress);
  console.log("Final dETH balance:", ethers.formatEther(finalBalance));

  // 6. Check contract ETH balance
  const contractETH = await contract.getContractETHBalance();
  console.log("Contract ETH balance:", ethers.formatEther(contractETH));
}

main().catch(console.error);
