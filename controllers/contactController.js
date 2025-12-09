const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
//@desc Get all contacts
//@route GET /api/contacts
//@ascess public

const getContacts = asyncHandler(async (req,res) => {
    const contacts = await  Contact.find();
    res.status(200).json({message:"GET all contacts"});
});

//@desc POST all contacts
//@route POST /api/contacts
//@ascess public

const createContact = asyncHandler(async (req,res) => {
    console.log("The request body is: ",req.body);
    const {name,email,phone} = req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const contact = await Contact.create({
        name,
        email,
        phone,
    });
    res.status(201).json(contact);
});

//@desc Get all contacts
//@route GET /api/contacts/:id
//@ascess public

const getContact = asyncHandler(async (req,res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});

//@desc update all contacts
//@route update /api/contacts/:id
//@ascess public

const UpdateContact = asyncHandler(async (req,res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    const updatedContact = await Contact.findByIdAndUpdate(req.params.id,req.body,{new: true});
    res.status(200).json(updatedContact);
});

//@desc delete all contacts
//@route delete /api/contacts/:id
//@ascess public

const deleteContact = asyncHandler(async (req,res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    await Contact.remove();
    res.status(200).json(contact);
});

module.exports = {
    getContacts,
    createContact,
    getContact,
    UpdateContact,
    deleteContact
};