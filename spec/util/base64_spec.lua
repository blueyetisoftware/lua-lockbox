local Array = require("lockbox.util.array")
local Stream = require("lockbox.util.stream")
local Base64 = require("lockbox.util.base64")

describe("Base64 Tests", function()
    setup(function()
        local Lockbox = require("lockbox")
        assert.is_false(Lockbox.ALLOW_INSECURE, "ALLOW_INSECURE should be false for secure-only tests")
    end)

    local test_vectors = {
        { plain = "foobar", enc = "Zm9vYmFy" },
        { plain = "fooba", enc = "Zm9vYmE=" },
        { plain = "foob", enc = "Zm9vYg==" },
        { plain = "foo", enc = "Zm9v" },
        { plain = "fo", enc = "Zm8=" },
        { plain = "f", enc = "Zg==" },
        { plain = "", enc = "" },
    }

    describe("Test Vectors", function()
        for _, v in ipairs(test_vectors) do
            it("should encode '" .. v.plain .. "' to '" .. v.enc .. "'", function()
                -- Test fromStream
                local out = Base64.fromStream(Stream.fromString(v.plain))
                assert.are.equal(v.enc, out)

                -- Test fromArray
                out = Base64.fromArray(Array.fromString(v.plain))
                assert.are.equal(v.enc, out)

                -- Test fromString
                out = Base64.fromString(v.plain)
                assert.are.equal(v.enc, out)

                -- Test toStream
                out = Base64.toStream(v.enc)
                out = Stream.toString(out)
                assert.are.equal(v.plain, out)

                -- Test toArray
                out = Base64.toArray(v.enc)
                out = Array.toString(out)
                assert.are.equal(v.plain, out)

                -- Test toString
                out = Base64.toString(v.enc)
                assert.are.equal(v.plain, out)
            end)
        end
    end)

    describe("Padding Tests", function()
        local paddingTests = {
            { plain = "", enc = "" },
            { plain = "a", enc = "YQ==" },
            { plain = "ab", enc = "YWI=" },
            { plain = "abc", enc = "YWJj" },
        }

        for _, test in ipairs(paddingTests) do
            it("should handle padding for '" .. test.plain .. "'", function()
                local encoded = Base64.fromString(test.plain)
                assert.are.equal(test.enc, encoded)

                local decoded = Base64.toString(test.enc)
                assert.are.equal(test.plain, decoded)
            end)
        end
    end)
end)
