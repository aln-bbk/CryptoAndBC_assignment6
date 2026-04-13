## Project Defense: ERC-20 Token Development & Testing

### 1. Introduction and Objective
"In this project, I developed and tested a custom cryptocurrency token based on the **ERC-20** standard. The primary objective was to master the **Hardhat** development environment, utilize industry-standard libraries from **OpenZeppelin**, and ensure contract reliability through automated testing."

### 2. Technology Stack
* **Solidity 0.8.20+**: The smart contract programming language.
* **Hardhat**: A development framework used for compiling, deploying, and testing the contract.
* **OpenZeppelin (v5.0)**: A library of secure, audited smart contract templates. I integrated the `ERC20` and `Ownable` modules.
* **Ethers.js (v6)**: A JavaScript library used to interact with the Ethereum blockchain.

### 3. Smart Contract Architecture (`MyToken.sol`)
"My contract inherits from two parent contracts:
1.  **ERC20**: Provides standard functionality such as balance tracking, transfers, and token metadata (Name: MyToken, Symbol: MTK).
2.  **Ownable**: Implements access control, allowing only the authorized owner to perform specific actions.

**Key Technical Details:**
* **Constructor**: When the contract is deployed, it calls the `Ownable` constructor with `msg.sender`, explicitly setting the deployer as the initial owner. It also mints an initial supply of **1,000,000 tokens** to the creator's address.
* **Minting Function**: I extended the base functionality by adding a `mint` function. By using the `onlyOwner` modifier, I ensured that only the contract administrator has the authority to issue new tokens."

### 4. Automated Testing
"To verify the contract's logic and security, I wrote **5 automated tests** using Mocha and Chai:
1.  **Initial Supply**: Confirmed that the deployer receives exactly 1,000,000 MTK upon deployment.
2.  **Authorized Minting**: Verified that the owner can successfully mint new tokens to other addresses.
3.  **Access Control**: Confirmed that non-owner accounts are blocked from minting, triggering the `OwnableUnauthorizedAccount` custom error.
4.  **Token Transfers**: Validated the successful transfer of tokens between different user accounts.
5.  **Edge Case (Insufficient Balance)**: Verified that the contract prevents users from sending more tokens than they own, triggering the `ERC20InsufficientBalance` error."

### 5. Deployment Process
"The deployment was conducted in a local development environment using the **Hardhat Network**.

**Technical Workflow:**
* **Local Node**: I initialized a local blockchain node (via `npx hardhat node`), which simulated the Ethereum network and provided virtual accounts with test ETH.
* **Deployment Script**: I used a JavaScript script (`deploy.js`) utilizing **Ethers.js v6**. The script fetches the contract factory, deploys the token with the specified initial supply, and waits for the transaction to be confirmed on the local network.
* **Verification**: Upon successful deployment, the script output the unique contract address. This local workflow allowed for rapid debugging and verification of the contract's behavior without requiring real-world gas fees or external testnet faucets."