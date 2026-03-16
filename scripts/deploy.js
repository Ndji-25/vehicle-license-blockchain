const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // Compile and deploy LicenseRegistry contract
  const LicenseRegistry = await hre.ethers.getContractFactory("LicenseRegistry");
  const licenseRegistry = await LicenseRegistry.deploy();

  await licenseRegistry.waitForDeployment();

  console.log("LicenseRegistry deployed to:", licenseRegistry.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});