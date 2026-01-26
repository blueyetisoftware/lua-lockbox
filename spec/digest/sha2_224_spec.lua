local Stream = require("lockbox.util.stream");
local Digest = require("lockbox.digest.sha2_224");

describe("SHA2-224 Tests", function()
    setup(function()
        local Lockbox = require("lockbox")
        assert.is_false(Lockbox.ALLOW_INSECURE, "ALLOW_INSECURE should be false for secure-only tests")
    end)

    local test = {};
    test["abc"] = "23097d223405d8228642a477bda255b32aadbce4bda0b3f7e36c9da7";
    test["abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq"] =
    "75388b16512776cc5dba5da1fd890150b0c6455cb4f58b1952522525";
    test["abcdefghbcdefghicdefghijdefghijkefghijklfghijklmghijklmn" ..
    "hijklmnoijklmnopjklmnopqklmnopqrlmnopqrsmnopqrstnopqrstu"] =
    "c97ca9a559850ce97a04a96def6d99a9e0e0e2ab14e6b8df265fc0b3";

    for k, v in pairs(test) do
        it("should hash '" .. k .. "' correctly", function()
            local expected = v;
            local actual = Digest()
                            .update(Stream.fromString(k))
                            .finish()
                            .asHex();

            assert.are.equal(expected, actual);
        end);
    end
end);
