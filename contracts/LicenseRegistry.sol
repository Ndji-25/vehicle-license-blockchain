// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract LicenseRegistry {

    struct License {
        string vehicleNumber;
        uint256 year;
        bytes32 discHash;
        bool revoked;
    }

    mapping(bytes32 => License) public licenses;

    function issueLicense(
        string memory vehicleNumber,
        uint256 year,
        bytes32 discHash
    ) public {

        licenses[discHash] = License(
            vehicleNumber,
            year,
            discHash,
            false
        );
    }

    function revokeLicense(bytes32 discHash) public {
        licenses[discHash].revoked = true;
    }

    function verifyLicense(bytes32 discHash) public view returns (bool) {
        return licenses[discHash].discHash != 0 && !licenses[discHash].revoked;
    }
}