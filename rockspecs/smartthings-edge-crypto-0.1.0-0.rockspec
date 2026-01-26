package = "smartthings-edge-crypto"
version = "0.1.0-0"
source = {
	url = "git+https://github.com/blueyetisoftware/smartthings-edge-crypto.git",
	tag = "0.1.0"
}
description = {
	summary = "Optimized cryptographic primitives for the SmartThings Edge platform"
	detailed = [[
		Fork of smartthings-edge-crypto with native Lua 5.3+ bitwise operations, optimized for SmartThings Edge runtime.
      	Faster, no external bit library dependencies, focused on Edge driver use cases (AES, HMAC, SHA).
	]],
	homepage = "https://github.com/blueyetisoftware/smartthings-edge-crypto.",
	license = "MIT/X11"
}
dependencies = {
	"lua >= 5.3"
}
build = {
  type = 'builtin',
  modules = {
    ['crypto'] = 'crypto/init.lua',
    ['crypto.digest.sha2_224'] = 'crypto/digest/sha2_224.lua',
    ['crypto.digest.md4'] = 'crypto/digest/md4.lua',
    ['crypto.digest.ripemd160'] = 'crypto/digest/ripemd160.lua',
    ['crypto.digest.ripemd128'] = 'crypto/digest/ripemd128.lua',
    ['crypto.digest.md5'] = 'crypto/digest/md5.lua',
    ['crypto.digest.md2'] = 'crypto/digest/md2.lua',
    ['crypto.digest.sha1'] = 'crypto/digest/sha1.lua',
    ['crypto.digest.sha2_256'] = 'crypto/digest/sha2_256.lua',
    ['crypto.mac.hmac'] = 'crypto/mac/hmac.lua',
    ['crypto.padding.isoiec7816'] = 'crypto/padding/isoiec7816.lua',
    ['crypto.padding.pkcs7'] = 'crypto/padding/pkcs7.lua',
    ['crypto.padding.zero'] = 'crypto/padding/zero.lua',
    ['crypto.padding.ansix923'] = 'crypto/padding/ansix923.lua',
    ['crypto.kdf.hkdf'] = 'crypto/kdf/hkdf.lua',
    ['crypto.kdf.pbkdf2'] = 'crypto/kdf/pbkdf2.lua',
    ['crypto.util.base64'] = 'crypto/util/base64.lua',
    ['crypto.util.array'] = 'crypto/util/array.lua',
    ['crypto.util.queue'] = 'crypto/util/queue.lua',
    ['crypto.util.stream'] = 'crypto/util/stream.lua',
    ['crypto.cipher.mode.pcbc'] = 'crypto/cipher/mode/pcbc.lua',
    ['crypto.cipher.mode.ctr'] = 'crypto/cipher/mode/ctr.lua',
    ['crypto.cipher.mode.cbc'] = 'crypto/cipher/mode/cbc.lua',
    ['crypto.cipher.mode.cfb'] = 'crypto/cipher/mode/cfb.lua',
    ['crypto.cipher.mode.ofb'] = 'crypto/cipher/mode/ofb.lua',
    ['crypto.cipher.mode.ecb'] = 'crypto/cipher/mode/ecb.lua',
    ['crypto.cipher.mode.ige'] = 'crypto/cipher/mode/ige.lua',
    ['crypto.cipher.des'] = 'crypto/cipher/des.lua',
    ['crypto.cipher.aes192'] = 'crypto/cipher/aes192.lua',
    ['crypto.cipher.aes128'] = 'crypto/cipher/aes128.lua',
    ['crypto.cipher.des3'] = 'crypto/cipher/des3.lua',
    ['crypto.cipher.aes256'] = 'crypto/cipher/aes256.lua'
  }
}
