local Lockbox = require("lockbox");

describe("MD5 Tests", function()
    local Stream, Digest;

    setup(function()
        Lockbox.ALLOW_INSECURE = true;
        assert.is_true(Lockbox.ALLOW_INSECURE, "ALLOW_INSECURE must be true for MD5 tests");

        Stream = require("lockbox.util.stream");
        Digest = require("lockbox.digest.md5");
    end)

    local test_vectors = {
        ["The quick brown fox jumps over the lazy dog"] = "9e107d9d372bb6826bd81d3542a419d6",
        ["The quick brown fox jumps over the lazy dog."] = "e4d909c290d0fb1ca068ffaddf22cbd0",
        [""] = "d41d8cd98f00b204e9800998ecf8427e",
        ["abc"] = "900150983cd24fb0d6963f7d28e17f72"
    }

    describe("Test Vectors", function()
        for message, expected in pairs(test_vectors) do
            it("should hash '" .. message .. "' correctly", function()
                local actual = Digest()
                    .update(Stream.fromString(message))
                    .finish()
                    .asHex()
                assert.are.equal(expected, actual)
            end)
        end
    end)

    describe("Edge Cases", function()
        it("should handle chunked updates", function()
            local complete = Digest()
                .update(Stream.fromString("abcdefgh"))
                .finish()
                .asHex()

            local chunked = Digest()
                .update(Stream.fromString("a"))
                .update(Stream.fromString("b"))
                .update(Stream.fromString("c"))
                .update(Stream.fromString("d"))
                .update(Stream.fromString("e"))
                .update(Stream.fromString("f"))
                .update(Stream.fromString("g"))
                .update(Stream.fromString("h"))
                .finish()
                .asHex()

            assert.are.equal(complete, chunked)
        end)

        it("should handle large data (1MB)", function()
            local largeData = string.rep("x", 1024 * 1024)
            local largeResult = Digest()
                .update(Stream.fromString(largeData))
                .finish()
                .asHex()

            assert.is_not_nil(largeResult)
            assert.are.equal(32, #largeResult)
        end)
    end)
end)


