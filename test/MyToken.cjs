const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken", function () {
  let myToken, deployer, addr1, addr2;

  beforeEach(async function () {
    [deployer, addr1, addr2] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    
    const initialSupply = ethers.parseEther("1000000");
    myToken = await MyToken.deploy(initialSupply);
  });

  // 1. Check initial supply
  it("Should deploy with correct initial supply", async function () {
    const expectedSupply = ethers.parseEther("1000000");
    expect(await myToken.balanceOf(deployer.address)).to.equal(expectedSupply);
  });

  // 2. Check minting by the owner
  it("Should allow owner to mint tokens", async function () {
    const mintAmount = ethers.parseEther("100");
    await myToken.mint(addr1.address, mintAmount);
    expect(await myToken.balanceOf(addr1.address)).to.equal(mintAmount);
  });

  // 3. Prevent non-owners from minting
  it("Should not allow non-owner to mint tokens", async function () {
    const mintAmount = ethers.parseEther("100");
    await expect(
      myToken.connect(addr1).mint(addr2.address, mintAmount)
    ).to.be.revertedWithCustomError(myToken, "OwnableUnauthorizedAccount")
     .withArgs(addr1.address);
  });

  // 4. Successful transfer between accounts
  it("Should allow transfers between accounts", async function () {
    const transferAmount = ethers.parseEther("100");
    await myToken.transfer(addr1.address, transferAmount);
    expect(await myToken.balanceOf(addr1.address)).to.equal(transferAmount);
  });

  // 5. Error when transferring an amount exceeding the balance
  it("Should fail when transferring more than balance", async function () {
    const initialOwnerBalance = await myToken.balanceOf(deployer.address);
    
    
    const illegalAmount = initialOwnerBalance + ethers.parseEther("1");

    await expect(
      myToken.transfer(addr1.address, illegalAmount)
    ).to.be.revertedWithCustomError(myToken, "ERC20InsufficientBalance");
  });
});