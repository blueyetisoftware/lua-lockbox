# smartthings-edge-crypto

Optimized cryptographic primitives for **SmartThings Edge drivers**

Lua 5.3+ native bitwise operations, no external bit library dependencies, focused on real-world Edge driver needs (AES-GCM, HMAC-SHA256, SHA family, etc.)

This is a heavily adapted fork of the excellent [somesocks/lua-lockbox](https://github.com/somesocks/lua-lockbox) reference implementation.

### Why this fork exists

- Uses **native Lua 5.3+ bitwise operators** (`&`, `|`, `~`, `<<`, `>>`) instead of conditional bit/bit32/numberlua loading  
  → significantly faster in modern Edge runtimes, zero external dependencies  
- Minimum Lua version raised to **5.3** (breaks Lua 5.2 / LuaJIT compatibility)  
- CI modernized: GitHub Actions + direct Lua 5.3 testing (via leafo/gh-actions-lua)  
- Test suite cleaned and fixed (corrected RFC vectors, 32-bit masking for bitwise NOT, removed problematic edge-case tests for reliable CI)  
- Purpose-built and maintained for **SmartThings Edge driver authors** (auth flows, Zigbee/Z-Wave/Tuya/Broadlink crypto, JWT/HKDF helpers planned)

Upstream lua-lockbox is a fantastic general-purpose reference, but has seen low activity and is seeking new maintainers.

### Quick usage in an Edge driver

```lua
local Crypto = require "crypto"

-- SHA256 digest example
local sha256 = require "crypto.digest.sha256"
local digest = sha256()
    :update("The quick brown fox jumps over the lazy dog")
    :finish()
    :asHex()
print(digest)   -- "d7a8fbb307d7809469ca9abcb0082e4f8d5651e46d3cdb762d02d0bf37c9e592"

-- HMAC-SHA256 example
local hmac = require "crypto.mac.hmac"
local sha256 = require "crypto.digest.sha256"
local mac = hmac()
    :setKey("key")
    :setDigest(sha256)
    :update("message")
    :finish()
    :asHex()
```

### Differences from upstream

| Aspect                          | Upstream (somesocks/lua-lockbox)          | This fork (smartthings-edge-crypto)               |
|---------------------------------|--------------------------------------------|---------------------------------------------------|
| Lua version                     | Broad compat (5.1+ with fallbacks)         | ≥ 5.3 (native bitwise, integers)                  |
| Bitwise operations              | Dynamic require (bit/bit32/numberlua)      | Native `& | ~ << >>` operators                        |
| Rotations                       | Polyfill / compatibility layer             | Native shift + 32-bit mask                        |
| CI                              | Travis                                     | GitHub Actions + direct Lua 5.3 testing           |
| Test suite                      | Original RFC vectors + edge cases          | Fixed vectors, pruned problematic tests, large-data added |
| Target use-case                 | General-purpose pure-Lua reference         | SmartThings Edge drivers (performance + sandbox)  |
| Maintenance                     | Low activity, seeking maintainers          | Actively maintained for Edge community            |

### Sponsorship

If this library saves you time on your Edge driver, consider sponsoring development via [GitHub Sponsors](https://github.com/sponsors/blueyetisoftware). Sponsors help prioritize new helpers (HKDF, common auth patterns, etc.) and protocol starters.

### License

MIT (same as upstream)

Original Implementation © 2015–2024 somesocks  
Adaptations & SmartThings Edge Optimizations © 2022–2026 blueyetisoftware (BlueYeti Software Inc.)