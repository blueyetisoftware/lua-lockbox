window.BENCHMARK_DATA = {
  "lastUpdate": 1769459925548,
  "repoUrl": "https://github.com/blueyetisoftware/lua-lockbox",
  "entries": {
    "Lua Lockbox Performance": [
      {
        "commit": {
          "author": {
            "name": "blueyetisoftware",
            "username": "blueyetisoftware"
          },
          "committer": {
            "name": "blueyetisoftware",
            "username": "blueyetisoftware"
          },
          "id": "df5a8515b804264ae8c1c842a256e7f3b2e45869",
          "message": "Test/busted",
          "timestamp": "2026-01-26T20:16:40Z",
          "url": "https://github.com/blueyetisoftware/lua-lockbox/pull/4/commits/df5a8515b804264ae8c1c842a256e7f3b2e45869"
        },
        "date": 1769459924690,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "md2",
            "value": 2.473,
            "unit": "s"
          },
          {
            "name": "md4",
            "value": 0.375,
            "unit": "s"
          },
          {
            "name": "md5",
            "value": 0.461,
            "unit": "s"
          },
          {
            "name": "sha1",
            "value": 0.662,
            "unit": "s"
          },
          {
            "name": "sha2_224",
            "value": 1.044,
            "unit": "s"
          },
          {
            "name": "sha2_256",
            "value": 1.039,
            "unit": "s"
          },
          {
            "name": "ripemd128",
            "value": 0.609,
            "unit": "s"
          },
          {
            "name": "ripemd160",
            "value": 0.834,
            "unit": "s"
          },
          {
            "name": "hmac_md5",
            "value": 0.477,
            "unit": "s"
          },
          {
            "name": "hmac_sha1",
            "value": 0.658,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_224",
            "value": 1.057,
            "unit": "s"
          },
          {
            "name": "hmac_sha2_256",
            "value": 1.05,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad encrypt",
            "value": 1.424,
            "unit": "s"
          },
          {
            "name": "des_ecb + zeroPad decrypt",
            "value": 1.422,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad encrypt",
            "value": 1.422,
            "unit": "s"
          },
          {
            "name": "des_cbc + zeroPad decrypt",
            "value": 1.427,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad encrypt",
            "value": 0.925,
            "unit": "s"
          },
          {
            "name": "aes128_ecb + zeroPad decrypt",
            "value": 1.026,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad encrypt",
            "value": 0.928,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + zeroPad decrypt",
            "value": 1.034,
            "unit": "s"
          },
          {
            "name": "aes128_cfb + zeroPad encrypt",
            "value": 0.916,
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
            "value": 0.905,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad encrypt",
            "value": 0.911,
            "unit": "s"
          },
          {
            "name": "aes128_ctr + zeroPad decrypt",
            "value": 0.909,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad encrypt",
            "value": 0.929,
            "unit": "s"
          },
          {
            "name": "aes128_ige + zeroPad decrypt",
            "value": 1.079,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad encrypt",
            "value": 0.929,
            "unit": "s"
          },
          {
            "name": "aes128_cbc + pkcs7Pad decrypt",
            "value": 1.072,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad encrypt",
            "value": 1.468,
            "unit": "s"
          },
          {
            "name": "aes256_cbc + zeroPad decrypt",
            "value": 1.633,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad encrypt",
            "value": 1.451,
            "unit": "s"
          },
          {
            "name": "aes256_ctr + zeroPad decrypt",
            "value": 1.46,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad encrypt",
            "value": 0.574,
            "unit": "s"
          },
          {
            "name": "tea_ecb + zeroPad decrypt",
            "value": 0.587,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad encrypt",
            "value": 0.622,
            "unit": "s"
          },
          {
            "name": "tea_cbc + zeroPad decrypt",
            "value": 0.667,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad encrypt",
            "value": 0.639,
            "unit": "s"
          },
          {
            "name": "xtea_ecb + zeroPad decrypt",
            "value": 0.662,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad encrypt",
            "value": 0.687,
            "unit": "s"
          },
          {
            "name": "xtea_cbc + zeroPad decrypt",
            "value": 0.722,
            "unit": "s"
          },
          {
            "name": "base64 encoding",
            "value": 0.426,
            "unit": "s"
          },
          {
            "name": "base64 decoding",
            "value": 0.436,
            "unit": "s"
          }
        ]
      }
    ]
  }
}