window.BENCHMARK_DATA = {
  "lastUpdate": 1769538837143,
  "repoUrl": "https://github.com/blueyetisoftware/smartthings-edge-crypto",
  "entries": {
    "Lua Lockbox Performance": [
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason Tipton",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "distinct": true,
          "id": "3ae92ad32590c28d067d2808da582f6c67c33b6b",
          "message": "Convert unit tests to the 'busted' framework",
          "timestamp": "2026-01-26T12:41:55-09:00",
          "tree_id": "396d07c64f831ab6e1fe233d1b37ad08dc39755f",
          "url": "https://github.com/blueyetisoftware/lua-lockbox/commit/3ae92ad32590c28d067d2808da582f6c67c33b6b"
        },
        "date": 1769463783009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.524,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.365,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.454,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.644,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.062,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.058,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.567,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.767,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.453,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.645,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.084,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.048,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.425,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.411,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.407,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.409,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.901,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.046,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.923,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.028,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.923,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.901,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.917,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.914,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.922,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.919,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.931,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.063,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.921,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.049,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.466,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.629,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.452,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.455,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.572,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.6,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.631,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.653,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.632,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.659,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.682,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.738,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.431,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.453,
            "unit": "s"
          }
        ]
      }
    ],
    "SmartThings Edge Crypto Performance": [
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason Tipton",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "distinct": true,
          "id": "f3c7b12625b2f45b69b0c6ee057569ba5b39f537",
          "message": "Change project name from lua-lockbox to smartthings-edge-crypto to finalize fork",
          "timestamp": "2026-01-26T13:43:08-09:00",
          "tree_id": "5b12fab552a51c473fea7c5e107d27abfe271451",
          "url": "https://github.com/blueyetisoftware/lua-lockbox/commit/f3c7b12625b2f45b69b0c6ee057569ba5b39f537"
        },
        "date": 1769467441705,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.143,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.288,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.373,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.529,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 0.88,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 0.827,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.46,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.639,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.367,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.532,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 0.847,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 0.852,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.139,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.14,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.153,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.146,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.725,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 0.827,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.73,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 0.825,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.737,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.745,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.735,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.729,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.727,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.739,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.753,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 0.878,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.738,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 0.854,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.131,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.285,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.124,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.13,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.446,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.476,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.497,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.508,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.506,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.521,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.549,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.583,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.355,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.313,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason Tipton",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "distinct": true,
          "id": "af60d30d7475a9818f1ea1b01875eea7516ea102",
          "message": "Fix README and LICENSE for copyright dates",
          "timestamp": "2026-01-26T13:50:36-09:00",
          "tree_id": "aaa92f1f32469428c84d775d7634668ad9ab6c1f",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/af60d30d7475a9818f1ea1b01875eea7516ea102"
        },
        "date": 1769467901888,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.605,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.347,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.459,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.65,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.054,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.055,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.557,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.787,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.459,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.653,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.065,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.046,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.436,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.453,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.442,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.438,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.924,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.031,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.929,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.044,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.938,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.94,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.928,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.926,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.929,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.943,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.943,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.075,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.93,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.062,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.451,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.647,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.481,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.48,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.566,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.594,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.637,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.666,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.634,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.656,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.679,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.736,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.495,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.448,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason Tipton",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "distinct": true,
          "id": "df26507494f43a7f62e7ed5d1568ba490dddf7b4",
          "message": "Link benchmark data to the README",
          "timestamp": "2026-01-26T13:57:58-09:00",
          "tree_id": "3be0baa448080644fbd43d740eba4f614b69b450",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/df26507494f43a7f62e7ed5d1568ba490dddf7b4"
        },
        "date": 1769468337870,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.599,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.374,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.465,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.656,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.092,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.067,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.556,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.772,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.463,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.657,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.056,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.054,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.447,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.446,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.45,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.457,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.924,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.063,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.944,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.044,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.937,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.923,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.94,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.938,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.939,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.948,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.953,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.089,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.939,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.085,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.499,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.663,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.472,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.482,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.558,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.594,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.633,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.663,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.637,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.654,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.689,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.729,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.431,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.434,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f70767f14cc0fd8226d93ed85d07af0e4ee20b3b",
          "message": "Update funding information for GitHub and Buy Me a Coffee",
          "timestamp": "2026-01-26T14:09:29-09:00",
          "tree_id": "1e324cbcddd4ad4f13f13d775f8ec996080f4ccc",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/f70767f14cc0fd8226d93ed85d07af0e4ee20b3b"
        },
        "date": 1769469027886,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.445,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.35,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.453,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.649,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.027,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.028,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.545,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.766,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.451,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.647,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.041,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.049,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.436,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.443,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.414,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.407,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.879,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.013,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.901,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.038,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.904,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.904,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.905,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.911,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.924,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.917,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.906,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.043,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.908,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.028,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.444,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.642,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.445,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.449,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.566,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.595,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.63,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.657,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.632,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.662,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.682,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.72,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.419,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.447,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5cbde48b41297a88325192cf98dbcd2eb6deca12",
          "message": "Update README with migration and performance details",
          "timestamp": "2026-01-26T14:24:31-09:00",
          "tree_id": "3560becc2733f7c894fa9e8bf6946f100f2ab8cb",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/5cbde48b41297a88325192cf98dbcd2eb6deca12"
        },
        "date": 1769469941187,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.51,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.354,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.46,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.674,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.045,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.044,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.541,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.762,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.458,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.649,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.093,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.069,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.449,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.446,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.418,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.436,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.94,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.06,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.95,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.056,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.945,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.956,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.952,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.936,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.923,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.946,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.945,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.099,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.953,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.066,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.477,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.641,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.46,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.457,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.552,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.6,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.634,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.654,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.636,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.654,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.69,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.731,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.444,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.427,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8272c54a2f90c36eb28fbe175e84afcb25932caa",
          "message": "Enhance README with badges for project information\n\nAdded badges for Lua version, license, and SmartThings Edge to README.",
          "timestamp": "2026-01-26T14:36:57-09:00",
          "tree_id": "ffd3d3bc77c75c030af11828136bd9b3dc079eb2",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/8272c54a2f90c36eb28fbe175e84afcb25932caa"
        },
        "date": 1769470676977,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.629,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.374,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.469,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.667,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.076,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.076,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.567,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.783,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.477,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.666,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.065,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.081,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.406,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.441,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.453,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.451,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.921,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.064,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.963,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.095,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.944,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.939,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.945,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.935,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.936,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.926,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.946,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.087,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.926,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.083,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.468,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.668,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.461,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.467,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.563,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.592,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.634,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.665,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.642,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.665,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.698,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.734,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.43,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.449,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8272c54a2f90c36eb28fbe175e84afcb25932caa",
          "message": "Enhance README with badges for project information\n\nAdded badges for Lua version, license, and SmartThings Edge to README.",
          "timestamp": "2026-01-26T14:36:57-09:00",
          "tree_id": "ffd3d3bc77c75c030af11828136bd9b3dc079eb2",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/8272c54a2f90c36eb28fbe175e84afcb25932caa"
        },
        "date": 1769472521903,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.59,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.351,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.463,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.655,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.038,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.046,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.542,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.757,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.454,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.644,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.02,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.031,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.421,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.408,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.404,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.408,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.907,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.019,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.903,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.021,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.909,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.903,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.904,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.895,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.899,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.901,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.909,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.034,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.894,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.031,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.431,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.616,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.439,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.444,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.571,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.603,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.628,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.653,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.626,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.651,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.679,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.715,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.425,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.427,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason Tipton",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason Tipton",
            "username": "blueyetisoftware"
          },
          "distinct": true,
          "id": "e4765f4453e9706cec777e9357fc509602190abb",
          "message": "Update GitHub Actions to use 'main' branch instead of 'master'",
          "timestamp": "2026-01-26T15:08:07-09:00",
          "tree_id": "73c6376b629f8fcebf881b2855f6ea85481f6de4",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/e4765f4453e9706cec777e9357fc509602190abb"
        },
        "date": 1769472551618,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.623,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.362,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.47,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.665,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.05,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.055,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.569,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.78,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.471,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.661,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.098,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.06,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.426,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.426,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.416,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.415,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.922,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.049,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.928,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.058,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.928,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.928,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.93,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.93,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.924,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.936,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.939,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.069,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.92,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.035,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.449,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.631,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.456,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.479,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.574,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.616,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.627,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.662,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.634,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.661,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.686,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.725,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.442,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.427,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "def8d97154bd2a0635df9e34599690d916797490",
          "message": "Enhance sponsorship section in README\n\nAdded sponsorship links for GitHub Sponsors and Buy Me a Coffee.",
          "timestamp": "2026-01-26T19:38:39-09:00",
          "tree_id": "381f90871d912381d97aeedcfadd3fdf834d5f44",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/def8d97154bd2a0635df9e34599690d916797490"
        },
        "date": 1769488782981,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.593,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.369,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.461,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.651,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.094,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.064,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.553,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.772,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.461,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.65,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.062,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.097,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.43,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.434,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.434,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.438,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.924,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.067,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.938,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.062,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.938,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.933,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.953,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.935,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.935,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.94,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.944,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.098,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.94,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.044,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.47,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.668,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.453,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.475,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.569,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.598,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.633,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.654,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.637,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.659,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.676,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.706,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.429,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.459,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a15f3e30212b8aa1b27c12ec00a09dae529aed0",
          "message": "Fix sponsorship links in README.md\n\nUpdated sponsorship links for GitHub Sponsors and Buy Me a Coffee.",
          "timestamp": "2026-01-26T19:39:23-09:00",
          "tree_id": "ea7650621462af75b64cb44dcffa7c25e24411d2",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/0a15f3e30212b8aa1b27c12ec00a09dae529aed0"
        },
        "date": 1769488822783,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.103,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.321,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.407,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.609,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 0.947,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 0.933,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.503,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.697,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.411,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.614,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 0.93,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 0.945,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.271,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.276,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.288,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.293,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.837,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 0.959,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.863,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 0.969,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.853,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.866,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.855,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.869,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.861,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.866,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.885,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 0.99,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.846,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 0.963,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.326,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.472,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.313,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.328,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.552,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.542,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.616,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.6,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.573,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.593,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.623,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.666,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.383,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.405,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jason@blueyetisoftware.com",
            "name": "Jason",
            "username": "blueyetisoftware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dc3b550d994a3f832b8e24c012fa201c104bde82",
          "message": "Simplify sponsorship section in README\n\nConsolidate sponsorship links into a single line for clarity.",
          "timestamp": "2026-01-27T09:32:58-09:00",
          "tree_id": "be6a72b6471dd6e60d0e1185bbaaf55406f682fd",
          "url": "https://github.com/blueyetisoftware/smartthings-edge-crypto/commit/dc3b550d994a3f832b8e24c012fa201c104bde82"
        },
        "date": 1769538836846,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.607,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.351,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.46,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.648,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.068,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.048,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.55,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.766,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.458,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.671,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.039,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.041,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.44,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.431,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.437,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.423,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.888,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.022,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.915,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.032,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.92,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad decrypt",
            "value": 0.907,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad encrypt",
            "value": 0.918,
            "unit": "s"
          },
          {
            "name": "aes128_ofb + zeroPad decrypt",
            "value": 0.918,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.914,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.929,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.921,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.042,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.906,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.054,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.447,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.624,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.458,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.457,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.585,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.624,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.635,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.66,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.636,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.659,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.687,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.723,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.433,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.429,
            "unit": "s"
          }
        ]
      }
    ]
  }
}