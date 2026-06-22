// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ResourceLibrary {

    struct Resource {
        string title;
        uint downloadCount;
    }

    Resource[] public resources;

    function addResource(
        string memory _title
    ) public {
        resources.push(
            Resource(_title, 0)
        );
    }

    function trackDownload(
        uint resourceId
    ) public {
        resources[resourceId]
            .downloadCount++;
    }
}