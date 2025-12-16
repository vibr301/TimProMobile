// Load environment variables from .env file
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

dotenv.config();


// Setup for __dirname in ES modules
const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Checks whether the given JWT token is still valid.
 * @param {string} t4s_token - The JWT token to validate.
 * @returns {boolean} - True if the token is valid and not expired.
 */
function isValidToken(t4s_token) {
    if (t4s_token) {
        try {
            const decoded = jwt.decode(t4s_token);
            console.log("Decoded token is", decoded);
            if (decoded && decoded.exp && decoded.exp > Date.now() / 1000) {
                console.log("Token is valid line 17");
                return true;
            }
        } catch (e) {
            console.error("Error decoding token", e);
        }
    }
    console.log("Token is not valid");
    return false;
}

/**
 * Fetches compatible agents for a given mission.
 * Downloads all agents from the API and delegates scoring to a Python script.
 * @param {object} mission - Mission data to match agents against.
 * @returns {Promise<string>} - Output from the Python matching script.
 */
async function getCompatibleAgents(mission) {
    const host = process.env.T4S_HOST;
    console.log(host);
    const token = await authenticate_t4s(host, process.env.T4S_EMAIL, process.env.T4S_PASSWORD);

    let allAgents = [];
    let page = 1;
    const limit = 1000;
    let hasMoreData = true;

    // Pagination loop to fetch all agents
    while (hasMoreData) {
        const url = `${host}/v2/agents?limit=${limit}&page=${page}`;
        console.log("Fetching agents from URL:", url);
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "authorization": `${token}`,
            },
        });

        if (!response.ok) {
            throw new Error("Error: " + response.statusText);
        }

        const data = await response.json();
        allAgents.push(...data.data);

        hasMoreData = data.data.length >= limit;
        page++;
    }

    // Save agents to temp file
    const tempFilePath = path.join(__dirname, 'agents_temp.json');
    fs.writeFileSync(tempFilePath, JSON.stringify(allAgents), { encoding: 'utf8' });
    let pythonOutput;

    // Execute Python script with agents and mission
    try {
        const startTime = Date.now();
        const pythonOutput = await runPythonScript(tempFilePath, mission);
        const endTime = Date.now();
        console.log("Python script execution duration:", (endTime - startTime) / 1000, "seconds");
        console.log("Python script output:", pythonOutput);
    } finally {
        // Clean up temp file
        try {
            fs.unlinkSync(tempFilePath);
        } catch (err) {
            console.error("Error deleting temp file:", err);
        }
    }
    return pythonOutput;
}

/**
 * Runs the external Python script to calculate compatibility scores.
 * @param {string} tempFilePath - Path to the temporary agents file.
 * @param {object} mission - Mission object passed as argument to Python script.
 * @returns {Promise<string>} - Output from Python script.
 */
function runPythonScript(tempFilePath, mission) {
    return new Promise((resolve, reject) => {
        const { spawn } = require("child_process");

        const pythonProcess = spawn("python", [
            path.join(__dirname, "matching_algo.py"),
            tempFilePath,
            JSON.stringify(mission)
        ]);

        let result = "";

        pythonProcess.stdout.on("data", (data) => {
            result += data.toString();
        });

        pythonProcess.stderr.on("data", (data) => {
            console.error(`stderr: ${data}`);
        });

        pythonProcess.on("close", (code) => {
            console.log("Python process finished with code", code);
            resolve(result);
        });

        pythonProcess.on("error", (err) => {
            console.error("Failed to start Python process:", err);
            reject(err);
        });
    });
}

/**
 * Updates or adds a key-value pair in the .env file.
 * @param {string} key - Environment variable name.
 * @param {string} value - New value to set.
 */
function updateEnvVariable(key, value) {
    const envFilePath = path.resolve(__dirname, '../.env');
    let envFileContent = fs.readFileSync(envFilePath, 'utf8');
    const envVars = envFileContent.split('\n');
    let variableUpdated = false;

    const updatedEnvVars = envVars.map(line => {
        if (line.startsWith(`${key}=`)) {
            variableUpdated = true;
            return `${key}=${value}`;
        }
        return line;
    });

    if (!variableUpdated) {
        updatedEnvVars.push(`${key}=${value}`);
    }

    fs.writeFileSync(envFilePath, updatedEnvVars.join('\n'));
}

/**
 * Authenticates to the T4S API and caches token if needed.
 * @param {string} host - API base URL.
 * @param {string} email - Email address used for authentication.
 * @param {string} password - Password used for authentication.
 * @returns {Promise<string>} - JWT token.
 */
async function authenticate_t4s(host, email, password) {
    const t4s_token = process.env.T4S_TOKEN;
    console.log("Token is (before calling isValidToken)", t4s_token);

    if (isValidToken(t4s_token)) {
        console.log("Returning the valid token line 53");
        return t4s_token;
    }

    const url = `${host}/v2/authentication`;
    const body = { password, email };

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error("Error: " + response.statusText);
    }

    const data = await response.json();
    const token = data.token;
    updateEnvVariable('T4S_TOKEN', token);

    return token;
}

/**
 * Creates a new agent using the T4S API.
 * @param {string} firstName - Agent's first name.
 * @param {string} lastName - Agent's last name.
 * @param {string} email - Agent's email address.
 * @returns {Promise<string>} - ID of the newly created agent.
 */
export default async function post_agent(firstName, lastName, email) {
    const host = process.env.T4S_HOST;
    const token = await authenticate_t4s(host, process.env.T4S_EMAIL, process.env.T4S_PASSWORD);

    const url = `${host}/v2/agents`;
    const body = { firstName, lastName, email };

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "authorization": `${token}`,
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error("Error: " + response.statusText);
    }

    const data = await response.json();
    return data.id_unique;
}

// Example mission to match
const mission = {
    "job_id": "IT223",
    "title": "Windows Server Configuration",
    "location": "Toulouse",
    "required_skills": ["windows server", "active directory", "networking"],
    "optional_skills": ["powershell scripting", "vpn setup"],
    "priority_level": "medium",
    "duration": "2d",
    "start_time": "2025-04-15T09:00:00",
    "description": "Configure a Windows Server with Active Directory, ensure network connectivity, and optionally set up VPN and PowerShell scripts.",
    "remote_possible": true
};

/** Run the agent matching process
getCompatibleAgents(mission).then(() => {
    console.log("Completed getCompatibleAgents call");
}).catch(error => {
    console.error("Error in getCompatibleAgents:", error);
});
*/