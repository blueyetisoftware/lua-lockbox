local Stream = require("lockbox.util.stream");
local Digest = require("lockbox.digest.sha2_256");

describe("SHA2-256 Tests", function()
    setup(function()
        local Lockbox = require("lockbox")
        assert.is_false(Lockbox.ALLOW_INSECURE, "ALLOW_INSECURE should be false for secure-only tests")
    end)

    local test = {};
    test["abc"] = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
    test["abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq"] =
    "248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1";
    test["abcdefghbcdefghicdefghijdefghijkefghijklfghijklmghijklmnhij" ..
         "klmnoijklmnopjklmnopqklmnopqrlmnopqrsmnopqrstnopqrstu"] =
    "cf5b16a778af8380036ce59e7b0492370b249b11e8f07a51afac45037afee9d1";

    for message, expected in pairs(test) do
        it("should hash '" .. message .. "' correctly", function()
            local actual = Digest()
                            .update(Stream.fromString(message))
                            .finish()
                            .asHex();

            assert.are.equal(expected, actual);
        end)
    end

    -- ============================================================================
    -- EDGE CASE TESTS FOR SHA2-256
    -- ============================================================================

    it("should handle multiple updates consistently", function()
        local fullData = Digest()
            .update(Stream.fromString("The quick brown fox jumps over the lazy dog"))
            .finish()
            .asHex();

        local partialData = Digest()
            .update(Stream.fromString("The quick brown "))
            .update(Stream.fromString("fox jumps "))
            .update(Stream.fromString("over the lazy dog"))
            .finish()
            .asHex();

        assert.are.equal(fullData, partialData);
    end)

    it("should handle large data (1MB)", function()
        local largeData = string.rep("y", 1024 * 1024);
        local largeResult = Digest()
            .update(Stream.fromString(largeData))
            .finish()
            .asHex();

        assert.is_not_nil(largeResult);
        assert.are.equal(64, string.len(largeResult));
    end)
end)

