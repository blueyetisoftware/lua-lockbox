local Crypto = {};

--[[
package.path =  "./?.lua;"
                .. "./cipher/?.lua;"
                .. "./digest/?.lua;"
                .. "./kdf/?.lua;"
                .. "./mac/?.lua;"
                .. "./padding/?.lua;"
                .. "./test/?.lua;"
                .. "./util/?.lua;"
                .. package.path;
--]]
Crypto.ALLOW_INSECURE = false;

Crypto.insecure = function()
    assert(Crypto.ALLOW_INSECURE,
            "This module is insecure!  It should not be used in production." ..
            "If you really want to use it, set Crypto.ALLOW_INSECURE to true before importing it");
end

return Crypto;
