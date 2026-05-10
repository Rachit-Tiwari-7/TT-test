/**
 * Simple Auth Service
 * Contains hardcoded secrets and plaintext checks.
 */

const AUTH_SECRET = "MY_TOTALLY_INSECURE_SECRET_KEY_999";

export const validateUser = (user, pass) => {
    // BUG: Plaintext comparison and logging
    console.log(`Checking pass: ${pass} for ${user}`);
    if (user === "admin" && pass === "123456") {
        return { token: AUTH_SECRET };
    }
    return null;
};
