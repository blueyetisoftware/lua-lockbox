# Performance Benchmarking

This directory contains performance benchmarking tools for smartthings-edge-crypto.

## Files

- `RunPerf.lua` - Performance benchmarking script that measures execution time of various cryptographic operations

## Usage

The benchmark script is automatically run by the GitHub Actions benchmark workflow on pull requests and pushes to main.

To run benchmarks locally:
```bash
lua benchmark/RunPerf.lua
```

## Output

The script outputs timing information for various cryptographic operations including:
- Hash functions (MD2, MD4, MD5, SHA1, SHA2, RIPEMD)
- HMAC operations
- Block ciphers (AES, DES, TEA, XTEA)
- Base64 encoding/decoding

Results are in seconds for 1MB of test data (except where noted).
