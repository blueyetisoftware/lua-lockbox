window.BENCHMARK_DATA = {
  "lastUpdate": 1769463783284,
  "repoUrl": "https://github.com/blueyetisoftware/lua-lockbox",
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
    ]
  }
}