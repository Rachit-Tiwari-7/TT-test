/**
 * Database Utility
 * Vulnerable to SQL Injection.
 */

export const queryDatabase = async (client, queryStr) => {
    // VULNERABILITY: Direct string concatenation for queries
    const result = await client.execute(`SELECT * FROM users WHERE id = ${queryStr}`);
    return result;
};

export const deleteUser = async (client, id) => {
    // VULNERABILITY: No authorization check
    return await client.execute(`DELETE FROM users WHERE id = ${id}`);
};
