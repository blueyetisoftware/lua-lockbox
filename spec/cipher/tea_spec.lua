local Array = require("lockbox.util.array");
local Stream = require("lockbox.util.stream");

local Lockbox = require("lockbox");

describe("TEA Cipher Tests", function()
    local ECBMode, ZeroPadding, TEACipher;

    setup(function()
        Lockbox.ALLOW_INSECURE = true;
        assert.is_true(Lockbox.ALLOW_INSECURE, "ALLOW_INSECURE must be true for TEA cipher tests");

        ECBMode = require("lockbox.cipher.mode.ecb");
        ZeroPadding = require("lockbox.padding.zero");
        TEACipher = require("lockbox.cipher.tea");
    end)

    it("should encrypt and decrypt correctly", function()
        local testVectors = {

    {
        mode = ECBMode,
        key = Array.fromHex("00000000000000000000000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("41ea3a0a94baa940"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("00000000000000000000000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0102030405060708"),
        ciphertext = Array.fromHex("6a2f9cf3fccf3c55"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("0123456712345678234567893456789a"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("34e943b0900f5dcb"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("0123456712345678234567893456789a"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0102030405060708"),
        ciphertext = Array.fromHex("773dc179878a81c0"),
        padding = ZeroPadding
    },

    };

        for _, v in ipairs(testVectors) do
            local cipher = v.mode.Cipher()
                    .setKey(v.key)
                    .setBlockCipher(TEACipher)
                    .setPadding(v.padding);

            local res = cipher
                        .init()
                        .update(Stream.fromArray(v.iv))
                        .update(Stream.fromArray(v.plaintext))
                        .finish()
                        .asHex();

            assert.are.equal(Array.toHex(v.ciphertext), res);

            local decipher = v.mode.Decipher()
                    .setKey(v.key)
                    .setBlockCipher(TEACipher)
                    .setPadding(v.padding);

            local res2 = decipher
                        .init()
                        .update(Stream.fromArray(v.iv))
                        .update(Stream.fromArray(v.ciphertext))
                        .finish()
                        .asHex();

            assert.are.equal(Array.toHex(v.plaintext), res2);
        end
    end)
end)
