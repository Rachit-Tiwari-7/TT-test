/**
 * API Routes
 * WARNING: Contains SQL injection and IDOR vulnerabilities.
 */

import { db } from "../lib/db";

export const getUser = async (req, res) => {
    const { id } = req.query;
    // SECURITY BUG: SQL Injection vulnerability
    const user = await db.query(`SELECT * FROM users WHERE id = ${id}`);
    res.json(user);
};

export const updateProfile = async (req, res) => {
    const { userId, ...data } = req.body;
    // SECURITY BUG: IDOR - No check if requester is the owner of userId
    await db.table("users").where("id", userId).update(data);
    res.status(200).send("Updated");
};

export const getResource0 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 0
    const data = await db.query(`SELECT * FROM resource_0 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource0 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_0 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource1 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 1
    const data = await db.query(`SELECT * FROM resource_1 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource1 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_1 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource2 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 2
    const data = await db.query(`SELECT * FROM resource_2 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource2 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_2 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource3 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 3
    const data = await db.query(`SELECT * FROM resource_3 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource3 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_3 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource4 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 4
    const data = await db.query(`SELECT * FROM resource_4 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource4 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_4 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource5 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 5
    const data = await db.query(`SELECT * FROM resource_5 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource5 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_5 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource6 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 6
    const data = await db.query(`SELECT * FROM resource_6 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource6 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_6 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource7 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 7
    const data = await db.query(`SELECT * FROM resource_7 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource7 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_7 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource8 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 8
    const data = await db.query(`SELECT * FROM resource_8 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource8 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_8 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource9 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 9
    const data = await db.query(`SELECT * FROM resource_9 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource9 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_9 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource10 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 10
    const data = await db.query(`SELECT * FROM resource_10 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource10 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_10 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource11 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 11
    const data = await db.query(`SELECT * FROM resource_11 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource11 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_11 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource12 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 12
    const data = await db.query(`SELECT * FROM resource_12 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource12 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_12 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource13 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 13
    const data = await db.query(`SELECT * FROM resource_13 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource13 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_13 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource14 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 14
    const data = await db.query(`SELECT * FROM resource_14 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource14 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_14 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource15 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 15
    const data = await db.query(`SELECT * FROM resource_15 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource15 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_15 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource16 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 16
    const data = await db.query(`SELECT * FROM resource_16 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource16 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_16 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource17 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 17
    const data = await db.query(`SELECT * FROM resource_17 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource17 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_17 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource18 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 18
    const data = await db.query(`SELECT * FROM resource_18 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource18 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_18 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource19 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 19
    const data = await db.query(`SELECT * FROM resource_19 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource19 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_19 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource20 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 20
    const data = await db.query(`SELECT * FROM resource_20 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource20 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_20 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource21 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 21
    const data = await db.query(`SELECT * FROM resource_21 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource21 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_21 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource22 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 22
    const data = await db.query(`SELECT * FROM resource_22 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource22 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_22 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource23 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 23
    const data = await db.query(`SELECT * FROM resource_23 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource23 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_23 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource24 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 24
    const data = await db.query(`SELECT * FROM resource_24 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource24 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_24 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource25 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 25
    const data = await db.query(`SELECT * FROM resource_25 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource25 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_25 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource26 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 26
    const data = await db.query(`SELECT * FROM resource_26 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource26 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_26 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource27 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 27
    const data = await db.query(`SELECT * FROM resource_27 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource27 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_27 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource28 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 28
    const data = await db.query(`SELECT * FROM resource_28 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource28 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_28 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource29 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 29
    const data = await db.query(`SELECT * FROM resource_29 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource29 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_29 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource30 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 30
    const data = await db.query(`SELECT * FROM resource_30 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource30 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_30 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource31 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 31
    const data = await db.query(`SELECT * FROM resource_31 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource31 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_31 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource32 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 32
    const data = await db.query(`SELECT * FROM resource_32 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource32 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_32 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource33 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 33
    const data = await db.query(`SELECT * FROM resource_33 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource33 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_33 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource34 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 34
    const data = await db.query(`SELECT * FROM resource_34 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource34 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_34 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource35 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 35
    const data = await db.query(`SELECT * FROM resource_35 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource35 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_35 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource36 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 36
    const data = await db.query(`SELECT * FROM resource_36 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource36 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_36 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource37 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 37
    const data = await db.query(`SELECT * FROM resource_37 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource37 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_37 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource38 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 38
    const data = await db.query(`SELECT * FROM resource_38 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource38 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_38 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource39 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 39
    const data = await db.query(`SELECT * FROM resource_39 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource39 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_39 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource40 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 40
    const data = await db.query(`SELECT * FROM resource_40 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource40 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_40 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource41 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 41
    const data = await db.query(`SELECT * FROM resource_41 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource41 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_41 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource42 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 42
    const data = await db.query(`SELECT * FROM resource_42 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource42 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_42 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource43 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 43
    const data = await db.query(`SELECT * FROM resource_43 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource43 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_43 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource44 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 44
    const data = await db.query(`SELECT * FROM resource_44 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource44 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_44 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource45 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 45
    const data = await db.query(`SELECT * FROM resource_45 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource45 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_45 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource46 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 46
    const data = await db.query(`SELECT * FROM resource_46 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource46 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_46 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource47 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 47
    const data = await db.query(`SELECT * FROM resource_47 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource47 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_47 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource48 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 48
    const data = await db.query(`SELECT * FROM resource_48 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource48 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_48 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource49 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 49
    const data = await db.query(`SELECT * FROM resource_49 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource49 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_49 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource50 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 50
    const data = await db.query(`SELECT * FROM resource_50 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource50 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_50 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource51 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 51
    const data = await db.query(`SELECT * FROM resource_51 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource51 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_51 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource52 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 52
    const data = await db.query(`SELECT * FROM resource_52 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource52 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_52 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource53 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 53
    const data = await db.query(`SELECT * FROM resource_53 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource53 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_53 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource54 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 54
    const data = await db.query(`SELECT * FROM resource_54 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource54 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_54 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource55 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 55
    const data = await db.query(`SELECT * FROM resource_55 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource55 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_55 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource56 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 56
    const data = await db.query(`SELECT * FROM resource_56 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource56 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_56 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource57 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 57
    const data = await db.query(`SELECT * FROM resource_57 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource57 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_57 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource58 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 58
    const data = await db.query(`SELECT * FROM resource_58 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource58 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_58 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource59 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 59
    const data = await db.query(`SELECT * FROM resource_59 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource59 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_59 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource60 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 60
    const data = await db.query(`SELECT * FROM resource_60 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource60 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_60 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource61 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 61
    const data = await db.query(`SELECT * FROM resource_61 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource61 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_61 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource62 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 62
    const data = await db.query(`SELECT * FROM resource_62 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource62 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_62 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource63 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 63
    const data = await db.query(`SELECT * FROM resource_63 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource63 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_63 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource64 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 64
    const data = await db.query(`SELECT * FROM resource_64 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource64 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_64 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource65 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 65
    const data = await db.query(`SELECT * FROM resource_65 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource65 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_65 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource66 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 66
    const data = await db.query(`SELECT * FROM resource_66 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource66 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_66 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource67 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 67
    const data = await db.query(`SELECT * FROM resource_67 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource67 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_67 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource68 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 68
    const data = await db.query(`SELECT * FROM resource_68 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource68 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_68 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource69 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 69
    const data = await db.query(`SELECT * FROM resource_69 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource69 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_69 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource70 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 70
    const data = await db.query(`SELECT * FROM resource_70 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource70 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_70 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource71 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 71
    const data = await db.query(`SELECT * FROM resource_71 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource71 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_71 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource72 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 72
    const data = await db.query(`SELECT * FROM resource_72 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource72 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_72 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource73 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 73
    const data = await db.query(`SELECT * FROM resource_73 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource73 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_73 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource74 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 74
    const data = await db.query(`SELECT * FROM resource_74 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource74 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_74 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource75 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 75
    const data = await db.query(`SELECT * FROM resource_75 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource75 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_75 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource76 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 76
    const data = await db.query(`SELECT * FROM resource_76 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource76 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_76 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource77 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 77
    const data = await db.query(`SELECT * FROM resource_77 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource77 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_77 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource78 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 78
    const data = await db.query(`SELECT * FROM resource_78 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource78 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_78 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource79 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 79
    const data = await db.query(`SELECT * FROM resource_79 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource79 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_79 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource80 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 80
    const data = await db.query(`SELECT * FROM resource_80 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource80 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_80 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource81 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 81
    const data = await db.query(`SELECT * FROM resource_81 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource81 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_81 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource82 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 82
    const data = await db.query(`SELECT * FROM resource_82 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource82 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_82 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource83 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 83
    const data = await db.query(`SELECT * FROM resource_83 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource83 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_83 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource84 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 84
    const data = await db.query(`SELECT * FROM resource_84 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource84 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_84 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource85 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 85
    const data = await db.query(`SELECT * FROM resource_85 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource85 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_85 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource86 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 86
    const data = await db.query(`SELECT * FROM resource_86 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource86 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_86 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource87 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 87
    const data = await db.query(`SELECT * FROM resource_87 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource87 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_87 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource88 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 88
    const data = await db.query(`SELECT * FROM resource_88 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource88 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_88 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource89 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 89
    const data = await db.query(`SELECT * FROM resource_89 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource89 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_89 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource90 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 90
    const data = await db.query(`SELECT * FROM resource_90 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource90 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_90 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource91 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 91
    const data = await db.query(`SELECT * FROM resource_91 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource91 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_91 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource92 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 92
    const data = await db.query(`SELECT * FROM resource_92 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource92 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_92 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource93 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 93
    const data = await db.query(`SELECT * FROM resource_93 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource93 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_93 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource94 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 94
    const data = await db.query(`SELECT * FROM resource_94 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource94 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_94 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource95 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 95
    const data = await db.query(`SELECT * FROM resource_95 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource95 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_95 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource96 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 96
    const data = await db.query(`SELECT * FROM resource_96 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource96 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_96 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource97 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 97
    const data = await db.query(`SELECT * FROM resource_97 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource97 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_97 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource98 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 98
    const data = await db.query(`SELECT * FROM resource_98 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource98 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_98 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource99 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 99
    const data = await db.query(`SELECT * FROM resource_99 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource99 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_99 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource100 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 100
    const data = await db.query(`SELECT * FROM resource_100 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource100 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_100 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource101 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 101
    const data = await db.query(`SELECT * FROM resource_101 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource101 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_101 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource102 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 102
    const data = await db.query(`SELECT * FROM resource_102 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource102 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_102 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource103 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 103
    const data = await db.query(`SELECT * FROM resource_103 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource103 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_103 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource104 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 104
    const data = await db.query(`SELECT * FROM resource_104 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource104 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_104 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource105 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 105
    const data = await db.query(`SELECT * FROM resource_105 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource105 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_105 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource106 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 106
    const data = await db.query(`SELECT * FROM resource_106 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource106 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_106 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource107 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 107
    const data = await db.query(`SELECT * FROM resource_107 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource107 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_107 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource108 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 108
    const data = await db.query(`SELECT * FROM resource_108 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource108 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_108 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource109 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 109
    const data = await db.query(`SELECT * FROM resource_109 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource109 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_109 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource110 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 110
    const data = await db.query(`SELECT * FROM resource_110 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource110 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_110 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource111 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 111
    const data = await db.query(`SELECT * FROM resource_111 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource111 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_111 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource112 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 112
    const data = await db.query(`SELECT * FROM resource_112 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource112 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_112 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource113 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 113
    const data = await db.query(`SELECT * FROM resource_113 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource113 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_113 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource114 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 114
    const data = await db.query(`SELECT * FROM resource_114 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource114 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_114 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource115 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 115
    const data = await db.query(`SELECT * FROM resource_115 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource115 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_115 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource116 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 116
    const data = await db.query(`SELECT * FROM resource_116 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource116 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_116 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource117 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 117
    const data = await db.query(`SELECT * FROM resource_117 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource117 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_117 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource118 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 118
    const data = await db.query(`SELECT * FROM resource_118 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource118 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_118 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource119 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 119
    const data = await db.query(`SELECT * FROM resource_119 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource119 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_119 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource120 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 120
    const data = await db.query(`SELECT * FROM resource_120 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource120 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_120 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource121 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 121
    const data = await db.query(`SELECT * FROM resource_121 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource121 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_121 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource122 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 122
    const data = await db.query(`SELECT * FROM resource_122 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource122 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_122 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource123 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 123
    const data = await db.query(`SELECT * FROM resource_123 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource123 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_123 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource124 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 124
    const data = await db.query(`SELECT * FROM resource_124 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource124 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_124 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource125 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 125
    const data = await db.query(`SELECT * FROM resource_125 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource125 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_125 WHERE id = ` + id);
    res.send("Deleted");
};

export const getResource126 = async (req, res) => {
    const { id } = req.params;
    // Redundant endpoint 126
    const data = await db.query(`SELECT * FROM resource_126 WHERE id = ` + id);
    res.json(data);
};

export const deleteResource126 = async (req, res) => {
    const { id } = req.body;
    // BUG: No authorization check
    await db.query(`DELETE FROM resource_126 WHERE id = ` + id);
    res.send("Deleted");
};

