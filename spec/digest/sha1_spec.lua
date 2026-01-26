local Lockbox = require("lockbox");

describe("SHA1 Tests", function()
    local Stream, Digest;

    setup(function()
        Lockbox.ALLOW_INSECURE = true;
        assert.is_true(Lockbox.ALLOW_INSECURE, "ALLOW_INSECURE must be true for SHA1 tests");

        Stream = require("lockbox.util.stream");
        Digest = require("lockbox.digest.sha1");
    end)
    local test = {};

    test[""] = "da39a3ee5e6b4b0d3255bfef95601890afd80709";
    test["abc"] = "a9993e364706816aba3e25717850c26c9cd0d89d";
    test["abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq"] = "84983e441c3bd26ebaae4aa1f95129e5e54670f1";
    test["abcdefghbcdefghicdefghijdefghijkefghijklfghijklmghijklmn" ..
         "hijklmnoijklmnopjklmnopqklmnopqrlmnopqrsmnopqrstnopqrstu"] =
    "a49b2446a02c645bf419f995b67091253a04a259";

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
    -- EDGE CASE TESTS FOR SHA1
    -- ============================================================================

    it("should handle multiple updates with small data (chunk processing)", function()
        local complete = Digest()
            .update(Stream.fromString("abcdefghijklmnop"))
            .finish()
            .asHex();

        local chunked = Digest()
            .update(Stream.fromString("abcd"))
            .update(Stream.fromString("efgh"))
            .update(Stream.fromString("ijkl"))
            .update(Stream.fromString("mnop"))
            .finish()
            .asHex();

        assert.are.equal(complete, chunked);
    end)

    it("should handle large data", function()
        local largeData = string.rep("x", 1024 * 1024);
        local largeResult = Digest()
            .update(Stream.fromString(largeData))
            .finish()
            .asHex();

        assert.is_not_nil(largeResult);
        assert.are.equal(40, string.len(largeResult));
    end)
end)
