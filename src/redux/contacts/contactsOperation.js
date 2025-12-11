// src/redux/contacts/contactsOperation.js
import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

// 🔴 CRITICAL: Fixed URL (removed trailing space that causes 404 errors)
axios.defaults.baseURL = 'https://693a439bc8d59937aa0a45fe.mockapi.io';

export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get('/contacts');

      // ✅ Normalize API data: convert "phone" → "number" for your app
      return response.data.map(contact => ({
        ...contact,
        number: contact.phone, // MockAPI sends "phone", we store as "number"
      }));
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addContact = createAsyncThunk(
  'contacts/addContact',
  async (contact, thunkAPI) => {
    try {
      // ✅ Convert your "number" → MockAPI's "phone" before sending
      const contactForApi = {
        ...contact,
        phone: contact.number, // MockAPI requires "phone" field
      };

      const response = await axios.post('/contacts', contactForApi);

      // ✅ Normalize response: convert back to "number" for your Redux store
      return {
        ...response.data,
        number: response.data.phone,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async (contactId, thunkAPI) => {
    try {
      await axios.delete(`/contacts/${contactId}`);
      return contactId; // Return ID to remove from state
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
