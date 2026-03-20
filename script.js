import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.7.0/+esm";

// ВСТАВЬ СВОЙ АДРЕС КОНТРАКТА
const contractAddress = "0x92e3f5A992c655E5A81912EcF605668fd4968859";

const ABI = [
{
"inputs": [],
"name": "getNote",
"outputs": [
{
"internalType": "string",
"name": "",
"type": "string"
}
],
"stateMutability": "view",
"type": "function"
},
{
"inputs": [
{
"internalType": "string",
"name": "_pureNote",
"type": "string"
}
],
"name": "pureNote",
"outputs": [
{
"internalType": "string",
"name": "",
"type": "string"
}
],
"stateMutability": "pure",
"type": "function"
},
{
"inputs": [
{
"internalType": "string",
"name": "_note",
"type": "string"
}
],
"name": "setNote",
"outputs": [],
"stateMutability": "nonpayable",
"type": "function"
}
];

let provider = null;
let signer = null;
let contract = null;

async function init(){

provider = new ethers.BrowserProvider(window.ethereum);

await provider.send("eth_requestAccounts", []);

signer = await provider.getSigner();

contract = new ethers.Contract(contractAddress, ABI, signer);

console.log("Connected:", await signer.getAddress());

}

// ЗАПИСЬ
async function setNote(){

const note = document.getElementById("inputNote").value;

const tx = await contract.setNote(note);

await tx.wait();

console.log("Note stored");

}

// ЧТЕНИЕ
async function getNote(){

const note = await contract.getNote();

document.getElementById("result").innerText = note;

}

// КНОПКИ
document.getElementById("writeNote").addEventListener("click", setNote);
document.getElementById("getNote").addEventListener("click", getNote);

// ЗАПУСК
init().catch(console.error);