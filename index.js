#!/usr/bin/env node
const yargs = require("yargs/yargs");
const { hideBin } = require('yargs/helpers');

const getUser = async (userName) => {
    try {
        const response = await fetch(`https://api.github.com/users/${userName}`);
        const res = await response.json();
        console.log(res);
    } catch (error) {
        console.log("Enter a Valid Username");
    } finally {
        console.log("********Completed fetching the detail********");
    }
};

const getRepos = async (userName) => {
    try {
        const response = await fetch(`https://api.github.com/users/${userName}/repos`);
        const res = await response.json();
        console.log("User Repositories:");
        res.forEach(repo => {
            console.log(repo.name);
        });
    } catch (error) {
        console.log("Enter a Valid Username");
    } finally {
        console.log("\n********Completed fetching the repos********");
    }
};

yargs(hideBin(process.argv)).command({
    command: 'user',
    describe: 'Get user info',
    builder: {
        name: {
            describe: 'GitHub username',
            demandOption: true,
            type: 'string'
        }
    },
    handler(argv) {
        getUser(argv.name);
    }
}).command({
    command: 'repos',
    describe: "Get a user's repositories",
    builder: {
        name: {
            describe: 'GitHub username',
            demandOption: true,
            type: 'string'
        }
    },
    handler(argv) {
        getRepos(argv.name);
    }
}).demandCommand(1, 'You need to provide a command: user or repos').help().argv;
