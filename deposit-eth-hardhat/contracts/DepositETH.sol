// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
// import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract DepositETH is ERC20, Ownable, ReentrancyGuard {
    event ETHDeposited(address indexed user, uint256 amount);
    event ETHWithdrawn(address indexed user, uint256 amount);

    constructor() ERC20("Deposit ETH Token", "dETH") Ownable(msg.sender) {}

    function deposit() external payable nonReentrant {
        require(msg.value > 0, "Must deposit some ETH");
        _mint(msg.sender, msg.value);
        emit ETHDeposited(msg.sender, msg.value);
    }

    function withdraw(uint256 amount) external nonReentrant {
        require(amount > 0, "Amount must be greater than 0");
        require(balanceOf(msg.sender) >= amount, "Insufficient dETH balance");

        _burn(msg.sender, amount);
        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "ETH transfer failed");

        emit ETHWithdrawn(msg.sender, amount);
    }

    function getContractETHBalance() external view returns (uint256) {
        return address(this).balance;
    }

    receive() external payable {}
}
