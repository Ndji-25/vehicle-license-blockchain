require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.20",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: [
        "0x16700d286b67435bcae07bd82ab01a3083d192e98926bf86ddbd8596b2f0db14"
      ]
    }
  }
};