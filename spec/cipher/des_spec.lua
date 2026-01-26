local Array = require("lockbox.util.array");
local Stream = require("lockbox.util.stream");

local Lockbox = require("lockbox");

describe("DES Cipher Tests", function()
    local ECBMode, CBCMode, PKCS7Padding, ZeroPadding, DESCipher;

    setup(function()
        Lockbox.ALLOW_INSECURE = true;
        assert.is_true(Lockbox.ALLOW_INSECURE, "ALLOW_INSECURE must be true for DES cipher tests");

        ECBMode = require("lockbox.cipher.mode.ecb");
        CBCMode = require("lockbox.cipher.mode.cbc");
        PKCS7Padding = require("lockbox.padding.pkcs7");
        ZeroPadding = require("lockbox.padding.zero");
        DESCipher = require("lockbox.cipher.des");
    end)

    it("should encrypt and decrypt correctly", function()
        local testVectors = {
    {
        mode = ECBMode,
        key = Array.fromHex("8000000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext= Array.fromHex("95A8D72813DAA94D"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("4000000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("0EEC1487DD8C26D5"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("2000000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("7AD16FFB79C45926"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("1000000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("D3746294CA6A6CF3"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("0800000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("809F5F873C1FD761"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("0400000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("C02FAFFEC989D1FC"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("0200000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("4615AA1D33E72F10"),
        padding = ZeroPadding
    },
    {
        mode = ECBMode,
        key = Array.fromHex("0100000000000000"),
        iv = Array.fromString(""),
        plaintext = Array.fromHex("0000000000000000"),
        ciphertext = Array.fromHex("8CA64DE9C1B123A7"),
        padding = ZeroPadding
    },

    {
        mode = CBCMode,
        key = Array.fromString("12345678"),
        iv = Array.fromString("abcdefgh"),
        plaintext = Array.fromString("This is the message to encrypt!!"),
        ciphertext = Array.fromHex("6CA9470C849D1CC1A59FFC148F1CB5E9CF1F5C0328A7E8756387FF4D0FE46050"),
        padding = PKCS7Padding
    },

    };

        local function runTest(v)
            local cipher = v.mode.Cipher()
                    .setKey(v.key)
                    .setBlockCipher(DESCipher)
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
                    .setBlockCipher(DESCipher)
                    .setPadding(v.padding);

            res = decipher
                        .init()
                        .update(Stream.fromArray(v.iv))
                        .update(Stream.fromArray(v.ciphertext))
                        .finish()
                        .asBytes();

            assert.are.equal(Array.toHex(v.plaintext), Array.toHex(res));
        end

        -- ECB tests
        for i = 1, 8 do
            runTest(testVectors[i])
        end

        -- CBC test
        runTest(testVectors[9])
    end)
end)
