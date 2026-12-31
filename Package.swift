// swift-tools-version: 6.0

import PackageDescription

let package = Package(
    name: "VallkillerMac",
    platforms: [
        .macOS(.v13)
    ],
    products: [
        .executable(name: "VallkillerMac", targets: ["VallkillerMac"])
    ],
    targets: [
        .executableTarget(name: "VallkillerMac")
    ]
)
