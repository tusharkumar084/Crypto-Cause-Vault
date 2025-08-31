// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract DonationTracker is Ownable {
    address public recipient;
    address[] private _allowedTokensList;
    mapping(address => uint256) public nativeDonatedBy;
    mapping(address => mapping(address => uint256)) public erc20DonatedBy;

    event Donated(address indexed donor, uint256 amount);
    event DonatedERC20(address indexed donor, address indexed token, uint256 amount);

    constructor(address _recipient, address[] memory _allowedTokens) Ownable(msg.sender) {
        recipient = _recipient;
        _allowedTokensList = _allowedTokens;
    }

    function donate() external payable {
        require(msg.value > 0, "Donation amount must be greater than 0");
        nativeDonatedBy[msg.sender] += msg.value;
        emit Donated(msg.sender, msg.value);
    }

    function donateERC20(address token, uint256 amount) external {
        require(amount > 0, "Donation amount must be greater than 0");
        require(_isAllowedToken(token), "Token not allowed");

        IERC20 erc20 = IERC20(token);
        uint256 balanceBefore = erc20.balanceOf(address(this));
        erc20.transferFrom(msg.sender, address(this), amount);
        uint256 balanceAfter = erc20.balanceOf(address(this));

        uint256 actualAmount = balanceAfter - balanceBefore;
        require(actualAmount >= amount, "Transfer failed");

        erc20DonatedBy[msg.sender][token] += actualAmount;
        emit DonatedERC20(msg.sender, token, actualAmount);
    }

    function hasDonated(address donor) external view returns (bool) {
        return nativeDonatedBy[donor] > 0 || _hasERC20Donations(donor);
    }

    function _hasERC20Donations(address donor) internal view returns (bool) {
        for (uint256 i = 0; i < _allowedTokensList.length; i++) {
            if (erc20DonatedBy[donor][_allowedTokensList[i]] > 0) {
                return true;
            }
        }
        return false;
    }

    function _isAllowedToken(address token) internal view returns (bool) {
        for (uint256 i = 0; i < _allowedTokensList.length; i++) {
            if (_allowedTokensList[i] == token) {
                return true;
            }
        }
        return false;
    }

    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }

    function withdrawERC20(address token) external onlyOwner {
        require(_isAllowedToken(token), "Token not allowed");
        IERC20 erc20 = IERC20(token);
        erc20.transfer(owner(), erc20.balanceOf(address(this)));
    }
}