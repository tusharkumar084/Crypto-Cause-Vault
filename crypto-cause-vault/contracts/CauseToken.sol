// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CauseToken is ERC20, Ownable {
    constructor(uint256 initialSupply)
        ERC20("CauseToken", "CAUSE")
        Ownable(msg.sender)  // <-- Fix: Pass initialOwner to Ownable
    {
        _mint(msg.sender, initialSupply * 10 ** 18);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}